# Custom Care Systems site — first version

Started 2026-12-01. Branch `feat/first-site`. Local only until Chris sends the GitHub repo.

## Spec
- Look and layout from webuildinweeks.com (origin/main): Inter font, blue palette, nav, footer,
  page hero, cards, steps, FAQ, CTA band. No CRM, booking, dialer, blog, calculators, mascot or WBIW words.
- Plain static HTML/CSS/JS, no build step, publish root = repo root.
- Pages: Home, Pricing, Contact (How it works page removed 2026-12-01 at Sam's request; footer Pricing → /index.html#pricing). Every "Try the demo" goes to the live demo at
  https://groundworksdev.com/hub/demo (Sam's second message, 2026-12-01). The brief below was
  first read as "build a demo here"; that build was dropped once the live demo turned up.
- Copy source: Sam's "Custom Care Systems: how it works" summary (2026-12-01).
- Live demo (for reference): no login, sample data in the visitor's browser (localStorage).
  Top bar switches Office portal / Wall tablet; Reset reloads sample data.
  - Create Note: six categories (Building, Special Instructions, Medical Changes, Admissions, Falls,
    General). Empty = "Nothing to report". Finalize locks the note and queues it for every staff member.
  - Reports: each staff member's read status for a day (Completed / Partial / Not Started); past days one click away.
  - Staff: add/remove portal users and kiosk staff; kiosk PINs shown. Someone added today only sees
    notes finalized after they were added.
  - Kiosk: PIN tap-in; must read every unread note before reaching the floor; 5-second hold per note
    before Confirm & Next unlocks; every read timestamped. Priya Okafor, PIN 4815, has 9 notes waiting.
  - Scenarios picker: Standard day, Med hold missed, Second fall, Resident walks out, Diet change missed.
    Each opens Reports and shows what happens when the shift misses the critical note.
- Rules: files ≤300 lines, functions <50 lines, tests first (node --test, no dependencies).

## Steps
- [x] 1. Project folder, branch, template CSS copied
- [x] 2. Site tests (line cap, shared nav/footer, links resolve, no WBIW leftovers, live demo link + PIN hint)
- [x] 3. Shared template + four marketing pages
- [x] 4. (dropped) local demo copy: the live demo exists
- [x] 5. Rewrite pages from Sam's updated summary
- [x] 6. Browser check desktop + phone (no sideways scroll at 390px)
- [x] 7. Commit
- [ ] 8. Push once Chris sends the GitHub repo

## Open questions for Sam
- Prices for the Pricing page (page says "priced by facility size" + "Ask for a price").
- Demo is branded "Accountability Hub", facility "Harrowgate". Rename to Custom Care Systems?
- Pricing setup-fee answer is vague on purpose until there is a real answer.
- "Ready for DOH" claim: confirm the read record is what a DOH surveyor would accept.
- Contact email: the live page uses customcaresolutions@gmail.com ("solutions", not "systems"). Keep it?
- Phone number to show, if any.
- Logo: none exists; text logo for now.
- Contact form: needs a place to send submissions once hosting is known. Email link for now.

## Review
2026-12-01: four pages built from the WBIW look (Inter, blue palette, nav/footer, hero, steps, cards, FAQ,
CTA band). Hero art is a mock of the wall tablet holding a note. 8/8 site tests pass (`npm test`).
Preview: `npm run serve`, then http://localhost:4321.
