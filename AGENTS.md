# Architecture rules
- Keep wedding experience content in its own file route and send guest and partner enquiries through the existing booking form with an event context; this preserves one enquiry delivery workflow.
- Resolve wedding photo asset pointers against the published Lovable origin, because the branded domain does not serve the asset proxy paths.

- Keep behind-the-scenes page metadata and content-backed schema in the shared browser-safe SEO module; leaf heads use it without changing rendered content, and the existing literal sitemap remains authoritative for public URLs.
- Canonical page identity uses the confirmed official domain while media proxy URLs keep their working asset origin; this separates search identity from asset delivery.
- Gift vouchers are recorded server-side before checkout and unlocked only by the verified Stripe webhook (voucher id travels as the Payment Link client_reference_id); the artwork lives in private storage and is served only for paid vouchers, so nothing in public/ may contain an unwatermarked voucher.
- Browser calls to voucher endpoints go to the published Lovable origin when the page runs on the branded domain, because that domain cannot run server routes that need secrets.
- Confirmation emails name the purchase from the payment-link id map in src/lib/stripe-bookings.ts, because Stripe payment notices carry no item names; every new Stripe link on the site gets a line there.
