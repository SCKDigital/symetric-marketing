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
            // Who-it's-for pages only (src/content.config.ts has the same
            // shape). Leave empty on every other page. Not required, because
            // most pages have none.
            type: "object",
            name: "condition",
            label: "Condition page (who-it's-for pages only)",
            description: "Fills the shared condition-page layout. The body holds only “What fits”.",
            fields: [
              opt("intro", "Opening paragraph", { component: "textarea" }, MARKS),
              opt("fact", "One line from the research (optional)", { component: "textarea" }, MARKS),
              {
                type: "object",
                name: "picture",
                label: "Picture from the sample report",
                description: "Cut by scripts/who-pictures.py. Must be a real report page.",
                fields: [
                  opt("src", "Image path"),
                  { type: "number", name: "page", label: "Report page number" },
                  opt("alt", "Alt text", { component: "textarea" }),
                  opt("caption", "Caption", { component: "textarea" }, MARKS),
                ],
              },
              opt("soon", "When you'll see something", { component: "textarea" }, MARKS),
              opt("appointment", "At the appointment", { component: "textarea" }, MARKS),
              opt("limits", "What it won't do", { component: "textarea" }, MARKS),
              {
                type: "object",
                name: "related",
                label: "Also see",
                list: true,
                ui: { itemProps: (i: any) => ({ label: i?.label }) },
                fields: [opt("label", "Link text"), opt("href", "Link")],
              },
            ],
          },
          {
            // About only (src/content.config.ts has the same shape).
            type: "object",
            name: "founder",
            label: "Founder header (About only)",
            description: "Photo and quote at the top of About. Leave empty on every other page.",
            fields: [
              opt("quote", "Quote from the story (the page's headline)", { component: "textarea" }),
              opt("name", "Name and role"),
              opt("line", "Line under the name"),
              opt("photo", "Photo path"),
              opt("photoAlt", "Photo alt text"),
            ],
          },
          {
            // How-to pages only (src/content.config.ts has the same shape).
            type: "object",
            name: "film",
            label: "Screen recording (how-to pages only)",
            description: "Shown in a phone beside the steps. Leave empty on every other page.",
            fields: [
              opt("src", "Video path (.mp4)"),
              opt("poster", "Still shown before it plays (.jpg)"),
              opt("alt", "What the recording shows"),
              opt("caption", "Line under the recording"),
            ],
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
          group("hero", "1. Hero", [
            str("heading", "Headline"),
            str("lede", "Line under the headline", { component: "textarea" }, MARKS),
            str("tryLabel", "Demo button"),
            str("reportLabel", "Report button"),
            { type: "string", name: "trust", label: "Short reassurances", description: "Each can be a link: [words](/page).", list: true },
          ]),
          group("record", "1. The record between appointments (first picture)", [
            str("gpLabel", "Label on the GP line"),
            str("visit", "First visit"),
            str("followUp", "Second visit"),
            str("nothing", "Between the visits"),
            str("keptLabel", "Label under the ribbons"),
            str("caption", "Caption", { component: "textarea" }),
            str("tag", "Tag"),
          ]),
          group("oneTap", "2. Track only what you experience (the check-in)", [
            str("heading", "Heading"),
            str("lede", "Text", { component: "textarea" }),
            str("listLabel", "Over the list"),
            str("mindLabel", "Mind group"),
            str("bodyLabel", "Body group"),
            str("minNote", "At-least-two note"),
            str("bodyNote", "Note under the list", { component: "textarea" }),
            str("skipLabel", "Skip link"),
            str("countLabel", "Question count", {}, "{i} and {n} are filled in."),
            str("todayText", "After an answer", {}, "{v} is the answer, {t} the sample's typical."),
            str("todayUntracked", "After an answer the sample doesn't track", {}, "{v} is the answer."),
            str("doneHeading", "When it's done: heading"),
            str("doneText", "When it's done: text"),
            str("againLabel", "Start again link"),
            str("privacy", "What happens to the answers"),
            str("chartLabel", "Line under the chart before an answer"),
          ]),
          {
            type: "object",
            name: "insights",
            label: "The three sample findings",
            description: "Shown in the record journey's report and in \"show me\". Wrap the word to colour in ==double equals==.",
            list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [
              str("label", "Small label"),
              str("headline", "Big line in \"show me\""),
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
                label: "What it rests on",
                description: "The days this finding rests on, from src/data/evidence.json.",
                options: [
                  { value: "pain-anxiety", label: "Widespread pain and anxiety, day by day" },
                  { value: "dizziness", label: "Dizziness, first thing and evening" },
                  { value: "sleep", label: "The days after poor and good nights" },
                ],
              },
            ],
          },
          group("journey", "3. From your phone to your doctor's desk (the scrolling journey)", [
            str("heading", "Heading"),
            str("lede", "Text under the heading", { component: "textarea" }),
            {
              type: "object",
              name: "steps",
              label: "Four steps",
              description: "Exactly four, in this order: week 1, week 3, week 6, day 90. Each one drives its own picture. In the figure, the line under it and the text, {dayName}, {consistent}, {weeks}, {standout}, {comparison}, {missed} and {days} are filled in from the sample data.",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.when }) },
              fields: [
                str("when", "When"),
                str("figure", "Big figure", { description: "The step's point as a number, read at a glance: 20 seconds, 14 days. Placeholders work here too." }),
                str("title", "Line under the figure"),
                str("text", "Text", { component: "textarea" }),
                str("do", "What you do"),
                str("get", "What you get"),
              ],
            },
            group("captions", "Captions under the chart", [
              str("day1Saved", "Week 1, after a finished check-in"),
              str("day1Unsaved", "Week 1, before one"),
              str("untracked", "Added when a pick has no sample data", {}, "{list} is replaced by the names."),
              str("week1", "Week 1"),
              str("week3", "Week 3"),
              str("week6", "Week 5 (first pattern)"),
              str("week6Added", "Week 5, when Sensory overwhelm isn't picked"),
              str("noScript", "Without JavaScript", {}, "{days} is filled in."),
            ]),
            str("findingLabel", "Week 5: line above the app's finding card"),
            str("reportTitle", "Day 90: report heading"),
            str("reportMine", "Day 90: note under the findings"),
            str("noData", "Lane note: no sample data"),
            str("fromSample", "Lane note: added from the sample"),
            str("reportGp", "Day 90: the line about your GP", {}, MARKS),
            str("reportFull", "Day 90: link to the full sample report"),
          ]),
          group("showMe", "4. When someone says \"show me\" (one finding, large)", [
            str("eyebrow", "Line above the finding"),
            str("alsoLabel", "Before the other findings", {}, "{i} and {n} are filled in."),
            str("fromReport", "After the evidence line"),
            str("reportLabel", "Button under the findings"),
          ]),
          group("wontTell", "5. What symetric won't tell you, and the price", [
            str("heading", "Heading"),
            cards("tiles", "Five tiles"),
            str("priceText", "Line under the price", { component: "textarea" }, `${MARKS} {later} is replaced by the later price from the Price block.`),
            str("soonHeading", "Before the app is in the stores: heading"),
            str("soonText", "Before the app is in the stores: text"),
            str("soonButton", "Before the app is in the stores: button"),
          ]),
          group("yourData", "Your record stays yours (where the data lives)", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("buttonLabel", "Button to /your-data"),
            str("linkLabel", "Link to /privacy"),
          ]),
          group("price", "Price", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("offer", "Offer label"),
            str("amount", "Price"),
            str("later", "Later price"),
            str("terms", "Line under the price"),
            { type: "string", name: "included", label: "What's included", list: true },
          ]),
          group("faq", "6. Questions beside the founder", [
            str("heading", "Heading"),
            str("allLabel", "Link to Help"),
            {
              type: "object",
              name: "items",
              label: "Questions",
              list: true,
              ui: { itemProps: (i: any) => ({ label: i?.q }) },
              fields: [str("q", "Question"), str("a", "Answer", { component: "textarea" }, MARKS)],
            },
          ]),
          group("founder", "6. Your experience is evidence (who built it)", [
            str("heading", "Heading"),
            str("text", "Text", { component: "textarea" }, MARKS),
            str("linkText", "Link to About"),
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
          str("effort", "What a day asks (under the list)", { component: "textarea" }, MARKS),
          group("core", "Mind and sleep", [
            str("eyebrow", "Small label"),
            str("heading", "Heading"),
            str("mindTitle", "Mind card title"),
            str("mindText", "Mind card text", { component: "textarea" }, MARKS),
            str("sleepTitle", "Sleep card title"),
            str("sleepText", "Sleep card text", { component: "textarea" }, MARKS),
            str("mindListHeading", "Heading over the eight mind measures"),
            str("scoring", "How it's scored", { component: "textarea" }, MARKS),
            str("mindReport", "Mind: a finding from the sample report", { component: "textarea" }, MARKS),
            str("sleepReport", "Sleep: a finding from the sample report", { component: "textarea" }, MARKS),
            str("eventsReport", "Events: a finding from the sample report", { component: "textarea" }, MARKS),
            str("dayTitle", "Reminders card title"),
            str("dayText", "Reminders card text", { component: "textarea" }, MARKS),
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
            str("bodyReport", "Body: a finding from the sample report", { component: "textarea" }, MARKS),
          ]),
          group("limits", "What it doesn't track", [
            str("heading", "Heading"),
            { type: "string", name: "items", label: "Things it doesn't track", list: true },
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

// Like str, but not required: for the condition group, which most pages leave empty.
function opt(name: string, label: string, ui: Record<string, unknown> = {}, description?: string): any {
  return { type: "string", name, label, description, ui };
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
