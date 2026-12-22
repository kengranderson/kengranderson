# KenGranderson.com | Claude Design brief
22 December 2026 · Ken Granderson → Claude Design, via ChatGPT

Start with the [working brand kit](../design/brand-kit.md). This brief updates the creative direction in the [October handoff](claude/2026-10-26-redesign-vite-react-site.md). Preserve the existing site and work in design concepts first.

## The assignment
Make Ken recognizable as a leading voice on what Black communities can accomplish when they create, control and own technology. Within ten seconds a visitor should know who Ken is, what he stands for and where to see something he built. A community organizer should recognize a possibility for their neighborhood. A technologist should want to inspect the work. A potential partner should know how to start a conversation.

Ken wants the quality and unusual longevity of the work to be unmistakable. Show dated originals, name collaborators and explain what people could do afterward. Avoid unsupported claims of exclusivity or guesses about anyone else's motives.

## First review
Present two genuinely different homepage compositions at 1440 and 390 pixels wide. Use the same words and evidence so Ken can judge the visual direction.

1. **The portrait.** A contemporary magazine cover. Tight portrait against ink, oversized name on the left, tagline in warm paper, a single red rule. Let the first receipt peek above the fold. On mobile keep the face in view and stack the statement below it.
2. **The evidence.** Open on an enlarged detail from the 2002 Roxbury.com interface alongside the proclamation, Ken's name and a small portrait. Use a caption to distinguish the original screen from the recognition. On mobile lead with one legible detail and offer the full original on tap.

Recommend one direction and explain the tradeoff. Include a brand board for each, a mobile project detail and a share graphic. Stop for Ken's selection before expanding the system. No code changes or publishing.

## Homepage sequence
- **Opening.** Use the brand kit copy. Give “Here are my receipts” an obvious destination on the same page.
- **Three receipts.** Roxbury.com, the Government of Saint Lucia and Black Facts Online. Lead each with a human need, show one original artifact, then give a clear path to the project. Example for Saint Lucia — “Could you check for a government announcement before getting on the bus?” Show the actual government site and explain access to forms and news. Avoid invented savings.
- **Consider This.** After Roxbury, set a single question apart with generous space. “If we could put Roxbury online in 2002, what could your neighborhood have built with the technology available to you then? What could you build today?” Keep this an occasional invitation to imagine missed opportunities. Keep the main narrative focused on the work.
- **Today.** Connect one historical project to a current initiative, e.g. Roxbury.com to My Bed-Stuy BK. Verify current status before labeling anything live. Offer My Story, My Work, Timeline, My Philosophy and Connect as routes deeper into the site. Finish with an invitation to discuss a community problem.

## Reusable project page
Prototype Roxbury.com first. Show year and place, the community need, Ken's specific role and collaborators, what was built, what changed, evidence with captions and sources, optional reflection and related work. Demonstrate an enlarged document, keyboard close, focus return and a readable mobile caption. Distinguish a feature from a measured result. Leave unsupported fields out.

Use [highlights.json](../../KenGranderson/highlights.json) as the index of 87 highlights, not 87 completed case studies. The October status flags missing work records. Keep the design compatible with [current JSON and static rendering](../../web/README.md), existing theme switching and self-hosted fonts. A database can come later. For future interviews, record who was involved, the constraints, what changed and what survives as evidence. Keep unpublished book notes private.

## Source material
Paths below are relative to KenGranderson/. Review crops and usage rights before release.
- Portrait candidates — photos/just-ken.png, photos/button-shirt.jpg, photos/shirt-tablet.jpg.
- Roxbury, 2002 — images/highlights/rox-events.jpg, rox-business.jpg, roxbury-proclamation.jpg and roxbury-herald.jpg in the same folder.
- Saint Lucia — images/highlights/stlucia.png. The timeline uses 2013. Confirm launch versus development year with Ken before final artwork.
- Black Facts Online, 1997 — images/highlights/bfo.jpg and bfoscreen.gif. Credit Ken Granderson and Dale Dowdie. Check the date of any later screenshot separately.
- Earlier work — images/highlights/350screen.jpg and 350news.jpg for the Boston Black history CD-ROM.

For the selected concept, deliver editable layouts, responsive components and states, SVG identity assets, image crop specs, design tokens mapped to web/src/site.css, captions and alt text. Test 320px reflow, 200% zoom, keyboard focus, reduced motion and WCAG AA contrast. Preserve original scans. Flag anything needing a better source.
