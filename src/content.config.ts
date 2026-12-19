import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    label: z.string().optional(),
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
    // evidence names the block of src/data/evidence.json a finding opens to.
    insights: z.array(z.object({ label: z.string(), text: z.string(), colour: domain, evidence: z.enum(["pain-anxiety", "dizziness", "sleep"]).optional() })),
    evidence: z.object({ heading: z.string(), text: z.string(), numbersLabel: z.string(), note: z.string() }),
    demo: z.object({ heading: z.string(), text: z.string(), buttonLabel: z.string(), note: z.string() }),
    // The visitor's own check-in in the hero, landing on page 6 of the report.
    tryIt: z.object({
      heading: z.string(),
      intro: z.string(),
      pickerLabel: z.string(),
      pickerHint: z.string(),
      mindLabel: z.string(),
      bodyLabel: z.string(),
      minNote: z.string(),
      untracked: z.string(),
      untrackedYou: z.string(),
      bodyNote: z.string(),
      bodyStepLabel: z.string(),
      mapHint: z.string(),
      diffuseLabel: z.string(),
      tagsLabel: z.string(),
      frontLabel: z.string(),
      backLabel: z.string(),
      mapLabel: z.string(),
      listLabel: z.string(),
      leftLabel: z.string(),
      rightLabel: z.string(),
      selectedLabel: z.string(),
      reportMapLabel: z.string(),
      reportMapNote: z.string(),
      moreLabel: z.string(),
      lessLabel: z.string(),
      saveLabel: z.string(),
      againLabel: z.string(),
      privacy: z.string(),
      savedNote: z.string(),
      previewCaption: z.string(),
      youLabel: z.string(),
    }),
    // The ninety days as ribbons, under the hero. Three captions, in the order
    // the scroll story shows them; the gap's dates are added from the data.
    ribbons: z.object({
      heading: z.string(),
      steps: z.array(z.string()).length(3),
      gapLabel: z.string(),
      lastLabel: z.string(),
    }),
    facts: z.array(titled),
    report: z.object({
      heading: z.string(),
      text: z.string(),
      buttonLabel: z.string(),
      fine: z.string(),
    }),
    // The Prepare tab: before, at and after an appointment.
    prepare: z.object({
      heading: z.string(),
      text: z.string(),
      steps: z.array(titled),
      linkText: z.string(),
    }),
    who: z.object({
      heading: z.string(),
      text: z.string(),
      weeks: z.array(z.object({ when: z.string(), lead: z.string(), rest: z.string() })),
      linkText: z.string(),
    }),
    turns: z.object({
      heading: z.string(),
      caption: z.string(),
      otherLabel: z.string(),
      otherNote: z.string(),
      otherItems: z.array(z.string()).min(2),
      otherEnd: z.string(),
      usNote: z.string(),
      mindLabel: z.string(),
      bodyLabel: z.string(),
      usEnd: z.string(),
      key: z.string(),
      columns: z.array(titled).length(3),
    }),
    // The record journey: six steps, each with its own picture, in this order.
    journey: z.object({
      heading: z.string(),
      lede: z.string(),
      // Each step ends on what it asks of you and what it gives back.
      steps: z.array(z.object({ when: z.string(), title: z.string(), text: z.string(), do: z.string(), get: z.string() })).length(6),
      captions: z.object({
        day1Saved: z.string(),
        day1Unsaved: z.string(),
        untracked: z.string(),
        week1: z.string(),
        week3: z.string(),
        week6: z.string(),
        week6Added: z.string(),
        all: z.string(),
        noScript: z.string(),
      }),
      reportTitle: z.string(),
      reportMine: z.string(),
      reportAll: z.string(),
      noData: z.string(),
      fromSample: z.string(),
      reportGp: z.string(),
      reportFull: z.string(),
    }),
    // "What's the catch?", straight after the journey, with the install.
    // The price line takes {later} from the price block.
    catch: z.object({
      heading: z.string(),
      priceText: z.string(),
      rows: z.array(titled),
      soonHeading: z.string(),
      soonText: z.string(),
      soonButton: z.string(),
    }),
    data: z.object({
      heading: z.string(),
      cards: z.array(titled),
      linkText: z.string(),
      exportHeading: z.string(),
      exportText: z.string(),
      deleteHeading: z.string(),
      deleteText: z.string(),
    }),
    price: z.object({
      heading: z.string(),
      text: z.string(),
      offer: z.string().optional(),
      amount: z.string(),
      later: z.string().optional(),
      terms: z.string(),
      included: z.array(z.string()),
    }),
    faq: z.object({ heading: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) }),
    founder: z.object({ heading: z.string(), text: z.string(), linkText: z.string() }),
    closing: z.object({
      heading: z.string(),
      getLabel: z.string(),
      demoLabel: z.string(),
      waitlistLabel: z.string(),
      waitlistButton: z.string(),
    }),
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
    core: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      mindTitle: z.string(),
      mindText: z.string(),
      sleepTitle: z.string(),
      sleepText: z.string(),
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
    }),
    cycle: z.object({ eyebrow: z.string(), heading: z.string(), text: z.string(), callout: z.array(z.string()) }),
    closing: z.object({ heading: z.string(), tryLabel: z.string(), reportLabel: z.string() }),
  }),
});

export const collections = { pages, home, tracks };
