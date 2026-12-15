/** The branded domain calls these endpoints cross-origin; the voucher id is the only credential. */
export const voucherCors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

export const voucherJson = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: voucherCors });

export const voucherPreflight = () => new Response(null, { status: 204, headers: voucherCors });
