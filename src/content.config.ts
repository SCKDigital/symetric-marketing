import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    label: z.string().optional(),
    // Who-it's-for pages only. When present, [slug].astro lays the page out
    // as a condition page (ConditionPage.astro): the body holds "What fits",
    // everything else comes from here so every condition page keeps the same
    // order. Text fields take **bold** and [links](/url).
    condition: z
      .object({
        intro: z.string(),
        fact: z.string().optional(),
        picture: z.object({ src: z.string(), page: z.number(), alt: z.string(), caption: z.string() }),
        soon: z.string(),
        appointment: z.string(),
        limits: z.string(),
        related: z.array(z.object({ label: z.string(), href: z.string() })),
      })
      .optional(),
    // About only: when present, the page opens with the founder's photo and
    // a quote from their story in place of the plain title.
    founder: z
      .object({
        quote: z.string(),
        name: z.string(),
        line: z.string(),
        photo: z.string(),
        photoAlt: z.string(),
      })
      .optional(),
    // How-to pages only: a screen recording of the steps. When present, the
    // page is laid out like /demo: words on the left, the phone on the right.
    film: z
      .object({
        src: z.string(),
        poster: z.string(),
        alt: z.string(),
        caption: z.string(),
      })
      .optional(),
  }),
});

// The homepage and What it tracks keep their layout in code; only the words
// live here, one file each, so Tina can edit them (tina/config.ts mirrors
// these shapes). Text fields accept **bold**, ==highlight== and [links](/url).
const titled = z.object({ title: z.string(), text: z.string() });
const domain = z.enum(["mood", "energy", "anxiety", "concentration", "irritability", "social", "sensory", "motivation", "sleep", "body"]);

const home = defineCollection({
  loader: glob({ pattern: "home.md", base: "./src/content/home" }),
  schema: z.object({
    seoTitle: z.string(),
    seoDescription: z.string(),
    hero: z.object({
      heading: z.string(),
      lede: z.string(),
      tryLabel: z.string(),
      reportLabel: z.string(),
      trust: z.array(z.string()),
    }),
    // 1. The record between appointments: the words around the first picture.
    record: z.object({
      gpLabel: z.string(),
      visit: z.string(),
      followUp: z.string(),
      nothing: z.string(),
      keptLabel: z.string(),
      caption: z.string(),
      tag: z.string(),
    }),
    // 2. Track only what you experience: the list and the one-question check-in.
    oneTap: z.object({
      heading: z.string(),
      lede: z.string(),
      listLabel: z.string(),
      mindLabel: z.string(),
      bodyLabel: z.string(),
      minNote: z.string(),
      bodyNote: z.string(),
      skipLabel: z.string(),
      countLabel: z.string(),
      todayText: z.string(),
      todayUntracked: z.string(),
      doneHeading: z.string(),
      doneText: z.string(),
      againLabel: z.string(),
      privacy: z.string(),
      chartLabel: z.string(),
    }),
    // The three sample findings. evidence names the block of
    // src/data/evidence.json each rests on; headline is its big line in "show me".
    insights: z.array(z.object({ label: z.string(), headline: z.string().optional(), text: z.string(), colour: domain, evidence: z.enum(["pain-anxiety", "dizziness", "sleep"]).optional() })),
    // 3. The record journey: four steps, each with its own picture, in this order.
    journey: z.object({
      heading: z.string(),
      lede: z.string(),
      // Each step ends on what it asks of you and what it gives back.
      steps: z.array(z.object({ when: z.string(), figure: z.string(), title: z.string(), text: z.string(), do: z.string(), get: z.string() })).length(4),
      captions: z.object({
        day1Saved: z.string(),
        day1Unsaved: z.string(),
        untracked: z.string(),
        week1: z.string(),
        week3: z.string(),
        week6: z.string(),
        week6Added: z.string(),
        noScript: z.string(),
      }),
      // Week 5: the line above the app's finding card.
      findingLabel: z.string(),
      reportTitle: z.string(),
      reportMine: z.string(),
      noData: z.string(),
      fromSample: z.string(),
      reportGp: z.string(),
      reportFull: z.string(),
    }),
    // 4. When someone says "show me".
    showMe: z.object({ eyebrow: z.string(), alsoLabel: z.string(), fromReport: z.string(), reportLabel: z.string() }),
    // 5. What symetric won't tell you, with the price and the install.
    // The price line takes {later} from the price block.
    wontTell: z.object({
      heading: z.string(),
      tiles: z.array(titled).length(5),
      priceText: z.string(),
      soonHeading: z.string(),
      soonText: z.string(),
      soonButton: z.string(),
    }),
    // Your record stays yours: where the data lives, in one band, with
    // /your-data and /privacy beside it. Replaced the sixth won't-tell tile.
    yourData: z.object({ heading: z.string(), text: z.string(), buttonLabel: z.string(), linkLabel: z.string() }),
    price: z.object({
      heading: z.string(),
      text: z.string(),
      offer: z.string().optional(),
      amount: z.string(),
      later: z.string().optional(),
      terms: z.string(),
      included: z.array(z.string()),
    }),
    // 6. Your experience is evidence: the founder, and three questions.
    faq: z.object({ heading: z.string(), allLabel: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) }),
    founder: z.object({ heading: z.string(), text: z.string(), linkText: z.string() }),
  }),
});

const tracks = defineCollection({
  loader: glob({ pattern: "what-it-tracks.md", base: "./src/content/tracks" }),
  schema: z.object({
    seoTitle: z.string(),
    seoDescription: z.string(),
    eyebrow: z.string(),
    heading: z.string(),
    lede: z.string(),
    tiers: z.array(z.object({ name: z.string(), status: z.string(), on: z.boolean() })),
    // What a day of it asks, under the always-on/optional card.
    effort: z.string(),
    core: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      mindTitle: z.string(),
      mindText: z.string(),
      sleepTitle: z.string(),
      sleepText: z.string(),
      // The eight mind measures, each with the app's own description (in code),
      // how every measure is scored, and one sample finding per card.
      mindListHeading: z.string(),
      scoring: z.string(),
      mindReport: z.string(),
      sleepReport: z.string(),
      eventsReport: z.string(),
      // Fitting check-ins around a working day, and events on the timeline.
      dayTitle: z.string(),
      dayText: z.string(),
      eventsTitle: z.string(),
      eventsText: z.string(),
      events: z.array(z.string()),
      quiet: z.string(),
    }),
    body: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      intro: z.string(),
      rhythm: z.array(z.object({ when: z.string(), title: z.string(), text: z.string() })),
      domainsHeading: z.string(),
      domains: z.array(z.object({ name: z.string(), detail: z.string(), always: z.boolean().optional() })),
      eventsHeading: z.string(),
      events: z.array(z.string()),
      mapTitle: z.string(),
      mapText: z.string(),
      painWords: z.array(z.string()),
      note: z.string(),
      bodyReport: z.string(),
    }),
    // What it doesn't track, beside how the reminders work.
    limits: z.object({ heading: z.string(), items: z.array(z.string()) }),
    cycle: z.object({ eyebrow: z.string(), heading: z.string(), text: z.string(), callout: z.array(z.string()) }),
    closing: z.object({ heading: z.string(), tryLabel: z.string(), reportLabel: z.string() }),
  }),
});

export const collections = { pages, home, tracks };
