import { z } from "zod";

/** Published origin: the branded domain cannot run the voucher endpoints. */
const PUBLISHED_ORIGIN = "https://iridescence-booking-bloom.lovable.app";

export const voucherInput = z.object({
  purchaserName: z.string().trim().min(1).max(120),
  purchaserEmail: z.string().trim().email().max(255).toLowerCase(),
  recipientName: z.string().trim().max(120).optional().or(z.literal("")),
  duration: z.enum(["60", "90"]),
});
export type VoucherInput = z.infer<typeof voucherInput>;

export const voucherId = z.string().uuid();

export type VoucherStatus = {
  status: "pending" | "paid";
  duration: 60 | 90;
  recipientName: string;
  purchaserName: string;
  /** Present only once the voucher is paid. */
  code?: string;
};

export function voucherDownloadUrl(id: string) {
  return `${PUBLISHED_ORIGIN}/book?voucher=${id}#gift-certificates`;
}

function apiBase() {
  if (typeof window === "undefined") return "";
  return /(^|\.)iridescencehealing\.com$/.test(window.location.hostname) ? PUBLISHED_ORIGIN : "";
}

export async function createVoucherRequest(data: VoucherInput): Promise<{ id: string }> {
  const res = await fetch(`${apiBase()}/api/public/vouchers/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const payload = (await res.json().catch(() => ({}))) as { id?: string; error?: string };
  if (!res.ok || !payload.id) {
    throw new Error(payload.error || "Could not save your details — please try again.");
  }
  return { id: payload.id };
}

/** Returns null when the voucher does not exist. */
export async function fetchVoucherStatus(id: string): Promise<VoucherStatus | null> {
  const res = await fetch(`${apiBase()}/api/public/vouchers/status?id=${encodeURIComponent(id)}`);
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error("Could not check your voucher.");
  return (await res.json()) as VoucherStatus;
}

/** The blank voucher artwork; the server only returns it for a paid voucher. */
export async function fetchVoucherTemplate(id: string): Promise<Blob> {
  const res = await fetch(`${apiBase()}/api/public/vouchers/template?id=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error("Your voucher is not ready yet.");
  return res.blob();
}

/** Writes the names and voucher number onto the 1650×1275 voucher artwork. */
export async function renderVoucher(
  template: Blob,
  v: { recipientName: string; purchaserName: string; code: string },
): Promise<Blob> {
  const bitmap = await createImageBitmap(template);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not prepare your voucher.");
  ctx.drawImage(bitmap, 0, 0);
  const s = bitmap.width / 1650;

  await Promise.all([
    document.fonts.load('600 56px "Cormorant Garamond"'),
    document.fonts.load('500 24px "Inter"'),
  ]).catch(() => undefined);

  ctx.fillStyle = "#7a5a24";
  ctx.textBaseline = "alphabetic";
  const line = (text: string, x: number, y: number, maxWidth: number) => {
    let size = 56;
    do {
      ctx.font = `600 ${size * s}px "Cormorant Garamond", Georgia, serif`;
      size -= 2;
    } while (ctx.measureText(text).width > maxWidth * s && size > 24);
    ctx.fillText(text, x * s, y * s);
  };
  if (v.recipientName) line(v.recipientName, 490, 842, 800);
  if (v.purchaserName) line(v.purchaserName, 532, 924, 760);

  ctx.font = `500 ${22 * s}px "Inter", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(`Voucher no. ${v.code}`, (bitmap.width / 2), 1246 * s);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not prepare your voucher."))), "image/jpeg", 0.92),
  );
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Call directly from a click handler with an already prepared file. */
export async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
