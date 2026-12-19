// The story parts of /research: the lines people get told, with the findings
// that answer each, and the waits chart. Every figure here comes from an entry
// in research.ts (the `entry` id), and each one carries its count and its
// limit in `basis`, so a big number never stands alone.
//
// Same rules as research.ts: describe what a source found, never connect it to
// symetric, and keep findings that cut the other way (the "No change" trial).

export interface Finding {
  figure: string;
  text: string;
  basis: string;
  /** id of the entry in research.ts */
  entry: string;
}

export const heard: { id: string; line: string; findings: Finding[] }[] = [
  {
    id: "anxiety",
    line: "It’s probably just anxiety.",
    findings: [
      {
        figure: "2 in 3",
        text: "people later diagnosed with POTS had first been told their symptoms were anxiety.",
        basis: "323 of 500 people at one specialist clinic. Medical Journal of Australia, 2025.",
        entry: "pots",
      },
      {
        figure: "75%",
        text: "of people with hypermobile EDS had been diagnosed with anxiety along the way, among an average of 10.5 other diagnoses.",
        basis: "505 people in a global registry, mostly in the US. Genetics in Medicine Open, 2023.",
        entry: "hedsodyssey",
      },
      {
        figure: "1 in 3",
        text: "women were on antidepressants when they started ADHD medicine, up from 1 in 4 two years earlier. The rate fell once ADHD treatment began.",
        basis: "6,068 Australian women in prescription records, which don’t say why a medicine was prescribed. British Journal of Psychiatry, 2026.",
        entry: "adhdscripts",
      },
    ],
  },
  {
    id: "young",
    line: "You’re too young for that.",
    findings: [
      {
        figure: "1 in 7",
        text: "women aged 18 to 34 say their GP always takes them seriously and believes them. For men 65 and over, it’s 1 in 2.",
        basis: "241 young women in a national poll of 1,541, run by a think tank. The Australia Institute, 2026.",
        entry: "tai",
      },
      {
        figure: "76%",
        text: "of people whose pain began before they were 25 felt ignored or dismissed when seeking health care.",
        basis: "A voluntary survey of 6,059 people by a pain charity. Chronic Pain Australia, 2026.",
        entry: "painreport",
      },
      {
        figure: "2 in 3",
        text: "young adults with chronic illness believed or knew it began before they turned 18. Every one of them had been dismissed at some point.",
        basis: "33 interviews with people aged 19 to 29. Journal of Applied Youth Studies, 2026.",
        entry: "sydney",
      },
    ],
  },
  {
    id: "bad",
    line: "It can’t be that bad.",
    findings: [
      {
        figure: "38%",
        text: "of women in pain were prescribed pain relief in one hospital system. For men with the same complaint, it was 47%.",
        basis: "21,851 emergency discharge notes in Israel and the US. PNAS, 2024.",
        entry: "pnas",
      },
      {
        figure: "71%",
        text: "said dismissal by health professionals was a main problem when they sought help for pain.",
        basis: "12,792 survey responses to a Victorian government inquiry. People chose to take part. 2025.",
        entry: "victoria",
      },
      {
        figure: "1 in 3",
        text: "women who saw a doctor about bothersome periods felt dismissed. Most women felt believed.",
        basis: "A national sample of 3,570 women. Jean Hailes for Women’s Health, 2026.",
        entry: "jeanhailes",
      },
    ],
  },
  {
    id: "head",
    line: "It’s all in your head.",
    findings: [
      {
        figure: "1 in 12",
        text: "Australian adults had both a mental disorder in the past year and a long-term physical condition. Having both is common.",
        basis: "15,893 people interviewed, 2020 to 2022. Only some physical conditions were counted. Australian Bureau of Statistics.",
        entry: "abs",
      },
      {
        figure: "51%",
        text: "of adults with ADHD, autism or Tourette syndrome had hypermobile joints, against 20% of people in general.",
        basis: "109 adults in one UK region. Frontiers in Psychiatry, 2022.",
        entry: "csecs",
      },
      {
        figure: "1,610",
        text: "adults were asked about being doubted. Those still waiting for a diagnosis were doubted more, and being doubted went with more distress.",
        basis: "An online survey, so it shows a link, not a cause. General Hospital Psychiatry, 2024.",
        entry: "macquarie",
      },
    ],
  },
  {
    id: "remember",
    line: "Can’t you just tell me how it’s been?",
    findings: [
      {
        figure: "55%",
        text: "of answers about a week ago matched what people had logged at the time. For yesterday, it was 82%.",
        basis: "29 people with a heart condition, logging chest pain. European Heart Journal Digital Health, 2022.",
        entry: "memory",
      },
      {
        figure: "70%",
        text: "of people had stopped using a health app within about three months. Stopping is the usual pattern, not a failing.",
        basis: "18 studies covering 525,824 app users. Journal of Medical Internet Research, 2024.",
        entry: "apps",
      },
      {
        figure: "No change",
        text: "In one trial, sending symptom reports to the care team before appointments didn’t make patients feel better understood.",
        basis: "108 people with advanced cancer, who already felt well understood. JCO Oncology Practice, 2023.",
        entry: "parikh",
      },
    ],
  },
];

// Years to a diagnosis. Averages, except where the label says median.
export const waits: { label: string; years: number; basis: string; entry: string }[] = [
  { label: "Endometriosis, from GP records", years: 2.5, basis: "Median. 19,786 women, counted from the first symptom a GP wrote down.", entry: "endogp" },
  { label: "POTS", years: 6.7, basis: "500 people at one specialist clinic.", entry: "pots" },
  { label: "Hypermobile EDS, global registry", years: 10.4, basis: "505 people, mostly in the US.", entry: "hedsodyssey" },
  { label: "Endometriosis, as people remember it", years: 12.3, basis: "506 people, counted from their first symptoms.", entry: "endosurvey" },
  { label: "Hypermobile EDS, global survey", years: 22.1, basis: "3,360 people, mostly in the US, from memory.", entry: "hedsglobal" },
];

// The hero picture: the Australian POTS registry (entry "pots").
export const heroDots = { total: 500, filled: 323 };
