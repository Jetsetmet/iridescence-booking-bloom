import { createFileRoute } from "@tanstack/react-router";
import { voucherInput } from "@/lib/voucher";
import { voucherJson, voucherPreflight } from "@/lib/voucher-http";

/** Records an unpaid gift voucher before the buyer is sent to Stripe. */
export const Route = createFileRoute("/api/public/vouchers/create")({
  server: {
    handlers: {
      OPTIONS: async () => voucherPreflight(),
      POST: async ({ request }) => {
        try {
          const data = voucherInput.parse(await request.json());
          const { createVoucher } = await import("@/lib/vouchers.server");
          const id = await createVoucher(data);
          try {
            const { submitLeadData } = await import("@/lib/funnel.server");
            await submitLeadData({
              email: data.purchaserEmail,
              name: data.purchaserName,
              source: `gift-certificate-${data.duration}`,
            });
          } catch (e) {
            console.error("voucher lead capture failed", e);
          }
          return voucherJson({ id });
        } catch (error) {
          console.error("voucher create failed", error);
          return voucherJson({ error: "Could not save your details — please try again." }, 400);
        }
      },
    },
  },
});
