# Architecture rules
- Keep wedding experience content in its own file route and send guest and partner enquiries through the existing booking form with an event context; this preserves one enquiry delivery workflow.
- Resolve wedding photo asset pointers against the published Lovable origin, because the branded domain does not serve the asset proxy paths.

- Keep behind-the-scenes page metadata and content-backed schema in the shared browser-safe SEO module; leaf heads use it without changing rendered content, and the existing literal sitemap remains authoritative for public URLs.
- Canonical page identity uses the confirmed official domain while media proxy URLs keep their working asset origin; this separates search identity from asset delivery.
