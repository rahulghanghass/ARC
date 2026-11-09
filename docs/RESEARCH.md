# Competitor research: Indian road logistics websites

Researched 9 November 2026 to decide the structure and style of anshuroadcarriers.in. Each site's live homepage was fetched and read. Where only a summary or the extracted styling could be read, that's noted.

## Sites studied

| Site | What we looked at | What works | What to avoid |
|---|---|---|---|
| **VRL Logistics**, vrlgroup.in | Full homepage | Big proof numbers near the top (6000+ owned vehicles, 1300+ branches). "Book Now" and "Tracking" kept in the header. A "Full Truck Load Pickup" request page. A Contact Us form near the end of the page. Customer-care number and GST details in the footer. | Nine near-identical industry blurbs make the page long. The phone number appears only in the footer. |
| **CJ Darcl**, cjdarcl.com | Full homepage | **Call and WhatsApp links at the very top of the page.** Proof stats (branches, fleet, containers). A full fleet breakdown by vehicle type. Awards and client logos. Toll-free number repeated in the footer. Navy-and-red palette, close to ours. | A rotating slider with nine slides buries the main message. |
| **Premier Road Carriers (PRC)**, prclimited.co.in | Full homepage | Clear "50+ years" proof. Service cards (FTL, ODC, warehousing). Wall of client logos. | **Placeholder lorem-ipsum text is live** in the sectors section, and the same description is pasted under three different sectors. **No phone number on the homepage** at all. |
| **TCI**, tcil.com | Homepage (about 20 KB of extracted text read) | Strong single proof line ("moves 2.5% of India's GDP by value"). "Track Shipment" in the header. | A large cookie-consent wall and slider text that repeats several times. The page is heavy with marketing content before any useful information. |
| **V-Trans**, vtransgroup.com | Summary, styling and links only | **Phone link in the header.** Pickup-request and track-and-trace tools. Fleet size (2500+ vehicles) stated up front. | Could not verify the full layout; only a summary was available. |
| **Safexpress**, safexpress.com | Summary and styling only | Network numbers (gateways, offices) used as proof. | Could not verify the full layout. The extracted styling suggested very small body text, but that reading came from an automated tool and is unconfirmed. |
| **R.V. Transport Co.**, rvtc.in (smaller regional FTL carrier) | Full homepage | The closest match to Anshu's size. It states plainly what it offers: owned fleet, 40-ft trailers, GPS. Contact info near the top. Branch addresses with direct phone numbers. Named team members. An FAQ. A "Get A Quote" button in the header. | Headings are letter-spaced character by character, so screen readers spell them out letter by letter. Every footer link points to `#`, so none of them work. |

## Patterns adopted for Anshu Road Carriers

1. **Phone reachable from every screen.** It sits in the header on desktop. On phones, a red call button sits in the header and a bar fixed to the bottom carries **Call / WhatsApp / Quote**. CJ Darcl's call-and-WhatsApp-first header was the model. PRC (no phone on the homepage) and VRL (phone only in the footer) showed what to avoid.
2. **The motto as the hero headline.** "On Time. Every Load." is the H1 on the home page and returns in the final call-to-action band and in the footer logo.
3. **Proof numbers right after the hero**, as on VRL, CJ Darcl and PRC. Anshu's figures aren't known yet, so these are marked placeholders. No numbers have been invented.
4. **The fleet shown by type.** CJ Darcl lists vehicle types and RVTC names its trailers. Our fleet section and page show open vs closed containers with illustrations, "best for" lists and a comparison table.
5. **A low-effort quote request.** VRL has an FTL pickup form and RVTC a "Get A Quote" button. Ours is a three-field quick quote in the hero (pickup, drop, container type) that opens WhatsApp. The contact page has the full form.
6. **Business details in the footer** (GSTIN, address, phone), as VRL does. Indian B2B shippers check these.
7. **An FAQ** like RVTC's, answering real questions: which container to use, how rates are worked out, which documents are needed.

## Mistakes deliberately avoided

- No lorem ipsum or copy-pasted descriptions. Missing facts appear as visible, yellow-marked placeholders.
- No auto-rotating hero slider. One clear message, two buttons.
- No letter-spaced headings and no dead `#` links. Every link points to a real page or section.
- No cookie wall or heavy third-party scripts. The only external request is Google Fonts.
- No invented stats, testimonials or client logos. The testimonials block is in the code but switched off until real ones exist.
