import { createFileRoute } from "@tanstack/react-router";
import { voucherId } from "@/lib/voucher";
import { voucherCors, voucherJson, voucherPreflight } from "@/lib/voucher-http";

/** Serves the voucher artwork, and only for a voucher Stripe has confirmed as paid. */
export const Route = createFileRoute("/api/public/vouchers/template")({
  server: {
    handlers: {
      OPTIONS: async () => voucherPreflight(),
      GET: async ({ request }) => {
        const id = voucherId.safeParse(new URL(request.url).searchParams.get("id"));
        if (!id.success) return voucherJson({ error: "Unknown voucher" }, 400);
        try {
          const { getVoucher, downloadVoucherTemplate } = await import("@/lib/vouchers.server");
          const v = await getVoucher(id.data);
          if (!v) return voucherJson({ error: "Unknown voucher" }, 404);
          if (v.status !== "paid") return voucherJson({ error: "Payment not confirmed yet" }, 402);
          const image = await downloadVoucherTemplate(v.duration);
          return new Response(image, {
            status: 200,
            headers: { ...voucherCors, "Content-Type": "image/jpeg" },
          });
        } catch (error) {
          console.error("voucher template failed", error);
          return voucherJson({ error: "Could not load your voucher." }, 500);
        }
      },
    },
  },
});
