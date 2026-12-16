# Architecture rules
- Keep wedding experience content in its own file route and send guest and partner enquiries through the existing booking form with an event context; this preserves one enquiry delivery workflow.
- Resolve wedding photo asset pointers against the published Lovable origin, because the branded domain does not serve the asset proxy paths.

- Keep behind-the-scenes page metadata and content-backed schema in the shared browser-safe SEO module; leaf heads use it without changing rendered content, and the existing literal sitemap remains authoritative for public URLs.
- Canonical page identity uses the confirmed official domain while media proxy URLs keep their working asset origin; this separates search identity from asset delivery.
- Gift vouchers are recorded server-side before checkout and unlocked only by the verified Stripe webhook (voucher id travels as the Payment Link client_reference_id); the artwork lives in private storage and is served only for paid vouchers, so nothing in public/ may contain an unwatermarked voucher.
- Browser calls to voucher endpoints go to the published Lovable origin when the page runs on the branded domain, because that domain cannot run server routes that need secrets.
- Every Stripe product (public checkout URL, internal Payment Link id, confirmation wording) lives in the catalog in src/lib/stripe-bookings.ts; checkout buttons use checkoutUrl() and the webhook names the purchase from the same entry, because Stripe payment notices carry no item names. A test fails on any buy.stripe.com link outside the catalog.
- Emails owed for a Stripe payment are recorded per payment and kind in payment_email_deliveries and queued through deliverPaymentEmails; the webhook answers 500 while any is still owed so Stripe's retries resend only the missing ones. Never gate emails on the voucher's pending-to-paid change.
- The free meditation's video and signup sources are defined once in src/lib/meditation.ts and used by both signup views and the lead-magnet email template; the site queues that email itself and marks the lead (meditation_email_by_app) so the database trigger stays silent, which keeps one email definition.
