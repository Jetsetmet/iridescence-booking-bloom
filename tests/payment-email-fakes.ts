import { vi } from "vitest";

type Row = {
  id: string; attempts: number; kind: string; templateName: string;
  recipient: string; templateData: Record<string, unknown>; status: "pending" | "queued"; ref: string;
};

/** In-memory stand-ins for the payment email table and the email queue. */
export function paymentEmailFakes() {
  const rows: Row[] = [];
  const store = {
    savePaymentEmails: vi.fn(async (ref: string, emails: Array<Omit<Row, "id" | "attempts" | "status" | "ref">>) => {
      for (const e of emails) {
        if (!rows.some((r) => r.ref === ref && r.kind === e.kind)) {
          rows.push({ ...e, ref, id: `${ref}:${e.kind}`, attempts: 0, status: "pending" });
        }
      }
    }),
    claimUnsentPaymentEmails: vi.fn(async (ref: string) => rows.filter((r) => r.ref === ref && r.status === "pending")),
    finishPaymentEmail: vi.fn(async (email: { id: string }, queued: boolean) => {
      const row = rows.find((r) => r.id === email.id);
      if (row && queued) row.status = "queued";
    }),
  };
  // (templateName, templateData, recipient, messageId) => queued?
  const enqueueNotification = vi.fn(
    async (_template: string, _data: Record<string, any>, _recipient?: string, _messageId?: string) => true,
  );
  return { rows, store, enqueueNotification, reset: () => { rows.length = 0; enqueueNotification.mockReset(); enqueueNotification.mockResolvedValue(true); } };
}
