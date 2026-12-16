import * as React from 'react'
import { render } from '@react-email/components'
import { createClient } from '@supabase/supabase-js'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'Iridescence Healing'
const SENDER_DOMAIN = 'notify.notify.iridescencehealing.com'
const FROM_DOMAIN = 'notify.iridescencehealing.com'

// Use the service role key — email_send_log, suppressed_emails,
// email_unsubscribe_tokens, and the pgmq RPC wrappers are locked down so only
// the service role can read/write/execute them.
function getClient() {
  const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Supabase service client not configured')
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * Enqueue a transactional notification email directly from a server function,
 * bypassing the JWT-protected /lovable/email/transactional/send route.
 * Use only for templates with a fixed `to` recipient (owner notifications).
 *
 * Returns true once the email is in the queue (or the recipient has opted out,
 * so there is nothing to send), and false when it could not be queued.
 * Pass a stable `messageId` when the same email may be attempted more than once.
 */
export async function enqueueNotification(
  templateName: string,
  templateData: Record<string, any> = {},
  recipientOverride?: string,
  messageId: string = crypto.randomUUID(),
): Promise<boolean> {
  const template = TEMPLATES[templateName]
  if (!template) {
    console.error('enqueueNotification: template not found', { templateName })
    return false
  }
  const recipient = template.to ?? recipientOverride
  if (!recipient) {
    console.error('enqueueNotification: no recipient', { templateName })
    return false
  }

  try {
    const supabase = getClient()
    const normalizedEmail = recipient.toLowerCase()

    // Suppression check
    const { data: suppressed } = await supabase
      .from('suppressed_emails')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle()
    if (suppressed) {
      console.log('enqueueNotification: recipient suppressed', { templateName })
      return true
    }

    // Unsubscribe token (reuse or create)
    let unsubscribeToken: string
    const { data: existing } = await supabase
      .from('email_unsubscribe_tokens')
      .select('token, used_at')
      .eq('email', normalizedEmail)
      .maybeSingle()
    if (existing && !existing.used_at) {
      unsubscribeToken = existing.token
    } else {
      unsubscribeToken = generateToken()
      await supabase
        .from('email_unsubscribe_tokens')
        .upsert(
          { token: unsubscribeToken, email: normalizedEmail },
          { onConflict: 'email', ignoreDuplicates: true },
        )
      const { data: stored } = await supabase
        .from('email_unsubscribe_tokens')
        .select('token')
        .eq('email', normalizedEmail)
        .maybeSingle()
      if (stored?.token) unsubscribeToken = stored.token
    }

    const element = React.createElement(template.component, templateData)
    const html = await render(element)
    const text = await render(element, { plainText: true })
    const subject =
      typeof template.subject === 'function'
        ? template.subject(templateData)
        : template.subject

    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: recipient,
      status: 'pending',
    })

    const { error } = await supabase.rpc('enqueue_email', {
      queue_name: 'transactional_emails',
      payload: {
        message_id: messageId,
        to: recipient,
        from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
        sender_domain: SENDER_DOMAIN,
        subject,
        html,
        text,
        purpose: 'transactional',
        label: templateName,
        idempotency_key: messageId,
        unsubscribe_token: unsubscribeToken,
        queued_at: new Date().toISOString(),
      },
    })
    if (error) {
      console.error('enqueueNotification: enqueue failed', { templateName, error })
      return false
    }
    return true
  } catch (err) {
    // Never let notification failures break the user-facing submission
    console.error('enqueueNotification: unexpected error', { templateName, err })
    return false
  }
}