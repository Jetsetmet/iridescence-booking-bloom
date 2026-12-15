import { createFileRoute } from "@tanstack/react-router";
import { voucherId, type VoucherStatus } from "@/lib/voucher";
import { voucherJson, voucherPreflight } from "@/lib/voucher-http";

/** Tells the buyer's browser whether Stripe has confirmed payment for their voucher. */
export const Route = createFileRoute("/api/public/vouchers/status")({
  server: {
    handlers: {
      OPTIONS: async () => voucherPreflight(),
      GET: async ({ request }) => {
        const id = voucherId.safeParse(new URL(request.url).searchParams.get("id"));
        if (!id.success) return voucherJson({ error: "Unknown voucher" }, 400);
        try {
          const { getVoucher } = await import("@/lib/vouchers.server");
          const v = await getVoucher(id.data);
          if (!v) return voucherJson({ error: "Unknown voucher" }, 404);
          const paid = v.status === "paid";
          const body: VoucherStatus = {
            status: paid ? "paid" : "pending",
            duration: v.duration === 90 ? 90 : 60,
            recipientName: v.recipient_name ?? "",
            purchaserName: v.purchaser_name,
            ...(paid ? { code: v.code } : {}),
          };
          return voucherJson(body);
        } catch (error) {
          console.error("voucher status failed", error);
          return voucherJson({ error: "Could not check your voucher." }, 500);
        }
      },
    },
  },
});
