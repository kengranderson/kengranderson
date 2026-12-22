# Handoff: the record of Ken Granderson's work

> **Author:** Claude Code for Ken Granderson
> **Last updated:** 2026-12-22
> **Copyright:** Ken Granderson
> **Tool authored:** Claude Code
> **Audience:** Ken, and any AI tool continuing this work
> **Status:** Draft records, awaiting Ken's review

## Objective

Capture everything Ken has built and done, as structured records. Later these feed a relational database, then a searchable (vectorized) store and a chatbot about Ken's work. No database is needed yet. Ken wants to continue by conversation and make sure nothing is missed.

## Files

| File | Holds |
| --- | --- |
| [records/projects.json](records/projects.json) | 49 projects and proposals |
| [records/events.json](records/events.json) | 41 awards, talks, press, campaigns and other items |
| [records/parties.json](records/parties.json) | Organizations (1 so far) |
| [records/relations.json](records/relations.json) | Links between records |
| [records/tags.json](records/tags.json) | The allowed tag values |
| [records/projects-review.csv](records/projects-review.csv) | Projects in a spreadsheet, for review |

All 87 entries of `KenGranderson/highlights.json` are accounted for. `source_text` is the timeline's own wording with HTML removed. Every record is `draft` and `verified: false`. The website does not read these files.

## Decided by Ken

- Each BlackFacts product is its own record, linked under BlackFacts. Campaigns such as LinkNYC are events.
- Inner City Access and Roxbury.com 1.0 (1996) are one record, titled Roxbury.com 1.0.
- Saint Lucia government site: 2014 (`highlights.json` still says 2013).
- EZ-Info (Boston's Empowerment Zone directory): 1999.
- Diversity Schoolhouse: 100 schools in 14 states (`highlights.json` still says 75). Show version 3.0.
- Homepage highlights: 350 Years of History (1995), Roxbury.com 1.0 (1996), BlackFacts.com (1997), EZ-Info (1999), Roxbury.com 2.0 (2002), Saint Lucia (2014), the videos including Black Fact Of The Day™ (2020), Diversity Schoolhouse (2023), My Bed-Stuy (2026).

## Proposed, not approved

- Record types: project, event, evidence, party, writing, relation. Evidence is still a list of file names on each record; there are no writing records yet.
- Kinds, themes and "served" tags are the agent's suggestions. Most `status`, `ownership` and `role` values are `unknown`. `visibility` is `public` because the source is the public timeline.
- Loading into a vector store later, using the BlackFacts embedding standard. Where Ken's personal archive should live is undecided.

## Open questions

1. When did Black Fact Of The Day™ start? 2020 is the year Ken gave for the videos.
2. The videos: 2020 (Ken) replaces the timeline's 2021. Confirm.
3. Congressional Black Caucus Foundation site: 1997 (accomplishments list) or 1998 (timeline)?
4. Spelling: Sankore or Sankoré?
5. What did Ken build for the Boston Vegetarian Society, William Monroe Trotter Institute, Bessemer Venture Partners, Quality of Life Network and Urban Hang Suite?
6. Are CivicChat, Say Their Names and Voting While Black still proposals?
7. BlackFacts article count: biographies give different figures. "First Black Microsoft MVP" and "first online Black history database" need sources.

## Not captured yet

- Work outside the timeline, beyond Black Fact Of The Day, Sankore and My Bed-Stuy. The candidate list draws on private repositories, so it is in the private `blackfacts/tools` repository: `docs/handoffs/claude/2026-12-22-kengranderson-uncaptured-work.md`.
- Online forums started in 1997 on Black history, Black software development and Black reparations.
- Longer writing: essays, speeches such as Duty and Opportunity, transcripts.

## How to run the capture conversation

Paste this into the next tool:

> Read `docs/handoffs/claude/2026-12-22-work-records/README.md` and the records beside it. Interview me to complete the record of my work. Ask one question at a time, in plain language. Before changing several records at once, show me any inconsistencies or special cases. Never invent a fact: write "unknown". Mark what I tell you as confirmed, with the date. After each project, save it to the records and tell me what is left.

For each project, find out: the need, what was built, Ken's role, who else was involved, the start and end years, whether it still runs, who owns it, what changed for people, and what evidence survives.

Suggested order: the homepage highlights, the BlackFacts family, work outside the timeline, then the rest.

## Projects with no description (20)

- BlackFacts (1997), `blackfacts`
- The Boston Foundation Web Site (1998), `tbf`
- EZ-Info (1999), `ezinfo`
- AfterMeeting.com (2000), `aftermeeting`
- AirBeat (2000), `airbeat`
- Bay State Banner (2001), `baystatebanner`
- Boston Oil Consumers Alliance (2001), `boca`
- Nellie Mae Education Foundation (2001), `nmef`
- Adam Clayton Powell web site (2002), `acp`
- East Harbor Community Development Corporation (2002), `ehcdc`
- Northeastern University School of Education (2002), `nued`
- Rachel Abroms Designs (2002), `rachelabroms`
- Roxbury.com 2.0 (2002), `roxbury`
- Wayland Diversity Network (2002), `wayland`
- BizInSite (2003), `bizinsite`
- BOND (Boston Organization of Nutritionists and Dieticians of Color) (2003), `bond`
- Warp Portfolio Management Application (2003), `warp`
- Black Fact Of The Day™ (2020), `black-fact-of-the-day`
- My Bed-Stuy (2026), `my-bed-stuy`
- Sankore Community Information System (no year), `sankore-cis`

## Next actions

1. Ken reviews the spreadsheet and answers the open questions.
2. Run the capture conversation.
3. Turn agreed records into the site's content format. The 11 project records the site expects were never committed (see [status](../../../status.md)).

## Verification and rollback

A script checked that the 87 timeline entries map to records and that every relation points at an existing record. Facts themselves are not verified. Nothing outside this folder and the documentation index changed, so removing the folder undoes it.
