import { defineConfig } from "tinacms";

// Text fields with this hint accept the three inline marks the site renders
// (src/lib/inline.ts).
const MARKS = "Use **bold**, ==highlight== or [link text](/page).";

const DOMAINS = [
  { value: "mood", label: "Mood" },
  { value: "energy", label: "Energy" },
  { value: "anxiety", label: "Anxiety" },
  { value: "concentration", label: "Concentration" },
  { value: "irritability", label: "Irritability" },
  { value: "social", label: "Social depletion" },
  { value: "sensory", label: "Sensory overwhelm" },
  { value: "motivation", label: "Motivation" },
  { value: "sleep", label: "Sleep" },
  { value: "body", label: "Body (any body symptom)" },
];

const branch = process.env.HEAD || process.env.VERCEL_GIT_COMMIT_REF || "main";

export default defineConfig({
  branch,
  // Reads from TinaCloud creds if present (see .env), falls back to local-only
  // editing otherwise — so `astro dev` keeps working with no creds set.
  clientId: process.env.TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "brand",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "pages",
        label: "Pages",
        path: "src/content/pages",
        format: "md",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            required: true,
            description: "Used for the page's meta description, not shown on the page itself.",
          },
          {
            type: "string",
            name: "label",
            label: "Kicker label",
            description: "Small label shown above the title on the page (optional).",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
      {
        name: "home",
        label: "Homepage",
        path: "src/content/home",
        format: "md",
        match: { include: "home" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          str("seoTitle", "Browser tab title"),
          str("seoDescription", "Search engine description", { component: "textarea" }),
          group("hero", "Hero", [
            str("heading", "Headline"),
            str("lede", "Intro", { component: "textarea" }, MARKS),
            str("tryLabel", "Demo button"),
            str("reportLabel", "Report button"),
            { type: "string", name: "trust", label: "Three short reassurances", list: true },
          ]),
          {
            type: "object",
            name: "insights",
            label: "Insight cards around the demo",
            description: "Only the first three are shown. Wrap the word to colour in ==double equals==.",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              str("label", "Small label"),
              str("text", "Finding", { component: "textarea" }, MARKS),
              {
                type: "string",
                name: "colour",
                label: "Colour of the ==highlighted== word",
                required: true,
                options: DOMAINS,
              },
              {
                type: "string",
                name: "evidence",
                label: "What it opens to",
                description: "The days this finding rests on, from src/data/evidence.json.",
                options: [
                  { value: "gut-anxiety", label: "Gut and anxiety, day by day" },
                  { value: "dizziness", label: "Dizziness, first thing and evening" },
                  { value: "sleep", label: "The days after poor and good nights" },
                ],
              },
            ],
          },
          group("evidence", "What it found (findings that open to their days)", [
            str("heading", "Heading"),
            str("text", "Intro", { component: "textarea" }),
            str("numbersLabel", "Label on the table of numbers"),
            str("note", "Note under the findings"),
          ]),
          group("tryIt", "Try a check-in (hero)", [
            str("heading", "Heading"),
            str("intro", "Intro", { component: "textarea" }),
            str("pickerLabel", "Picker: question"),
            str("pickerHint", "Picker: hint"),
            str("mindLabel", "Picker: mind group"),
            str("bodyLabel", "Picker: body group"),
            str("minNote", "Picker: at-least-two note"),
            str("untracked", "Row Aisha doesn't track"),
            str("untrackedYou", "That row, once the visitor saves"),
            str("bodyNote", "Body step: note", { component: "textarea" }),
            str("bodyStepLabel", "Body step: heading"),
            str("mapHint", "Body map: question (the app's words)"),
            str("diffuseLabel", "Body map: diffuse option (the app's words)"),
            str("tagsLabel", "What it felt like: label (the app's words)"),
            str("frontLabel", "Body map: Front"),
            str("backLabel", "Body map: Back"),
            str("mapLabel", "Body map: Map"),
            str("listLabel", "Body map: List"),
            str("leftLabel", "Body map: your left"),
            str("rightLabel", "Body map: your right"),
            str("selectedLabel", "Body map: selected"),
            str("reportMapLabel", "Report map: heading (the report's words)"),
            str("reportMapNote", "Report map: note", { component: "textarea" }),
            str("moreLabel", "Link to the other questions", {}, "{n} becomes how many are left."),
            str("lessLabel", "Link back to two questions"),
            str("saveLabel", "Save button"),
            str("againLabel", "Start again link"),
            str("privacy", "What happens to the entry", { component: "textarea" }),
            str("savedNote", "Note after saving"),
            str("previewCaption", "Caption under the report page", { component: "textarea" }),
            str("youLabel", "Label on the visitor's point"),
          ]),
          group("demo", "Demo", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }),
            str("buttonLabel", "Start button"),
            str("note", "Note under the button", { component: "textarea" }),
          ]),
          group("ribbons", "Three months, in one picture (the ribbons)", [
            str("heading", "Heading"),
            {
              type: "string",
              name: "steps",
              label: "Three captions",
              description: "Keep three, in this order: drawing in, the last three days, all ninety.",
              list: true,
            },
            str("gapLabel", "Label on the gap", {}, "The gap's dates are added in front, from the data."),
            str("lastLabel", "Label on the last three days"),
          ]),
          cards("facts", "At-a-glance facts", "Icons follow the order."),
          group("report", "Sample report", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("buttonLabel", "Button"),
            str("fine", "Small print", {}, MARKS),
          ]),
          group("prepare", "Prepare (before and after an appointment)", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            cards("steps", "Three cards", "Before, the report, and afterwards."),
            str("linkText", "Link under the cards"),
          ]),
          group("who", "Who it's for", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            {
              type: "object",
              name: "weeks",
              label: "What the first weeks are like",
              description: "Four short steps, in order.",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.when }) },
              fields: [
                str("when", "When"),
                str("lead", "Headline"),
                str("rest", "Text"),
              ],
            },
            str("linkText", "Link to The first six weeks"),
          ]),
          group("turns", "Symptoms don't take turns (a mood diary against Symetric)", [
            str("heading", "Heading"),
            str("caption", "Small line at the top of the box"),
            str("otherLabel", "Other app: name of the row", {}, "Keep it generic. No app is named on the page."),
            str("otherNote", "Other app: line under the name"),
            { type: "string", name: "otherItems", label: "Other app: what it records", description: "The first one is the only score, so it is the only one with a dot.", list: true },
            str("otherEnd", "Other app: what you end up with"),
            str("usNote", "Symetric: line under the name"),
            str("mindLabel", "Label over the mind measures"),
            str("bodyLabel", "Label over the body measures"),
            str("usEnd", "Symetric: what you end up with"),
            str("key", "Key under the box"),
            cards("columns", "Three columns under the box"),
          ]),
          group("journey", "Follow your record (the scrolling journey)", [
            str("heading", "Heading"),
            str("lede", "Text under the heading", { component: "textarea" }),
            {
              type: "object",
              name: "steps",
              label: "Six steps",
              description: "Exactly six, in this order: day 1, week 1, week 3, week 6, missed days, day 90. Each one drives its own picture. In the text, {dayName}, {consistent}, {weeks}, {standout}, {comparison}, {missed} and {days} are filled in from the sample data.",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.when }) },
              fields: [
                str("when", "When"),
                str("title", "Title"),
                str("text", "Text", { component: "textarea" }),
                str("who", "Who the aside is about (You, Your GP)"),
                str("aside", "What it asks of them"),
              ],
            },
            group("captions", "Captions under the chart", [
              str("day1Saved", "Day 1, after a saved check-in"),
              str("day1Unsaved", "Day 1, before one"),
              str("untracked", "Added when a pick has no sample data", {}, "{list} is replaced by the names."),
              str("week1", "Week 1"),
              str("week3", "Week 3"),
              str("week6", "Week 6"),
              str("week6Added", "Week 6, when Sensory overwhelm isn't picked"),
              str("all", "All 90 days", {}, "{days} and {missed} are filled in."),
              str("noScript", "Without JavaScript", {}, "{days} is filled in."),
            ]),
            str("reportTitle", "Day 90: report heading"),
            str("reportMine", "Report note, findings on their list"),
            str("reportAll", "Report note, none on their list"),
            str("noData", "Lane note: no sample data"),
            str("fromSample", "Lane note: added from the sample"),
          ]),
          group("data", "Your data", [
            str("heading", "Heading"),
            cards("cards", "Cards", "Icons follow the order: lock, person, download."),
            str("linkText", "Link to Your data"),
            str("exportHeading", "Sample export: heading"),
            str("exportText", "Sample export: text", { component: "textarea" }),
            str("deleteHeading", "Deleting a week: heading"),
            str("deleteText", "Deleting a week: text", { component: "textarea" }),
          ]),
          group("price", "Price", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("amount", "Price"),
            str("terms", "Line under the price"),
            { type: "string", name: "included", label: "What's included", list: true },
          ]),
          group("faq", "FAQ", [
            str("heading", "Heading"),
            {
              type: "object",
              name: "items",
              label: "Questions",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.q }) },
              fields: [str("q", "Question"), str("a", "Answer", { component: "textarea" }, MARKS)],
            },
          ]),
          group("founder", "Who built it", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("linkText", "Link to About"),
          ]),
          group("closing", "Closing", [
            str("heading", "Heading"),
            str("getLabel", "Get the app button"),
            str("demoLabel", "Demo button"),
            str("waitlistLabel", "Waitlist label"),
            str("waitlistButton", "Waitlist button"),
          ]),
        ],
      },
      {
        name: "tracks",
        label: "What it tracks",
        path: "src/content/tracks",
        format: "md",
        match: { include: "what-it-tracks" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          str("seoTitle", "Browser tab title"),
          str("seoDescription", "Search engine description", { component: "textarea" }),
          str("eyebrow", "Small label"),
          str("heading", "Headline"),
          str("lede", "Intro", { component: "textarea" }, MARKS),
          {
            type: "object",
            name: "tiers",
            label: "Always on / optional list",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.name }) },
            fields: [
              str("name", "Name"),
              str("status", "Status"),
              { type: "boolean", name: "on", label: "Highlight as always on" },
            ],
          },
          group("core", "Mind and sleep", [
            str("eyebrow", "Small label"),
            str("heading", "Heading"),
            str("mindTitle", "Mind card title"),
            str("mindText", "Mind card text", { component: "textarea" }, MARKS),
            str("sleepTitle", "Sleep card title"),
            str("sleepText", "Sleep card text", { component: "textarea" }, MARKS),
            str("dayTitle", "Working-day card title"),
            str("dayText", "Working-day card text", { component: "textarea" }, MARKS),
            str("eventsTitle", "Events card title"),
            str("eventsText", "Events card text", { component: "textarea" }, MARKS),
            { type: "string", name: "events", label: "Event types shown as chips", list: true },
            str("quiet", "Paragraph under the cards", { component: "textarea" }, MARKS),
          ]),
          group("body", "Body", [
            str("eyebrow", "Small label"),
            str("heading", "Heading"),
            str("intro", "Intro", { component: "textarea" }, MARKS),
            {
              type: "object",
              name: "rhythm",
              label: "When it asks (three cards)",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.when }) },
              fields: [str("when", "When"), str("title", "Title"), str("text", "Text", { component: "textarea" }, MARKS)],
            },
            str("domainsHeading", "Heading over the body areas"),
            {
              type: "object",
              name: "domains",
              label: "Body areas you can rate",
              description: "Use the app's own names, in the app's order.",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.name }) },
              fields: [
                str("name", "Name"),
                str("detail", "What it covers"),
                { type: "boolean", name: "always", label: "Asked every evening (shows a badge)" },
              ],
            },
            str("eventsHeading", "Heading over the events"),
            { type: "string", name: "events", label: "Events", list: true },
            str("mapTitle", "Body map title"),
            str("mapText", "Body map text", { component: "textarea" }, MARKS),
            { type: "string", name: "painWords", label: "Words for pain (tags)", list: true },
            str("note", "Small print", { component: "textarea" }, MARKS),
          ]),
          group("cycle", "Cycle", [
            str("eyebrow", "Small label"),
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            { type: "string", name: "callout", label: "Callout paragraphs", list: true, ui: { component: "textarea" } },
          ]),
          group("closing", "Closing", [
            str("heading", "Heading"),
            str("tryLabel", "Demo button"),
            str("reportLabel", "Report button"),
          ]),
        ],
      },
    ],
  },
});

// Helpers for the two single-page collections above, so each field reads as
// one line.
function str(name: string, label: string, ui: Record<string, unknown> = {}, description?: string): any {
  return { type: "string", name, label, required: true, description, ui };
}

function group(name: string, label: string, fields: any[]): any {
  return { type: "object", name, label, fields };
}

function cards(name: string, label: string, description?: string): any {
  return {
    type: "object",
    name,
    label,
    description,
    list: true,
    ui: { itemProps: (i: any) => ({ label: i?.title }) },
    fields: [str("title", "Title"), str("text", "Text", { component: "textarea" }, MARKS)],
  };
}
