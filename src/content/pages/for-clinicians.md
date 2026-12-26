---
title: "The science behind symetric"
description: "What symetric measures, the evidence-based reasoning behind how it's built, and what the app deliberately does not claim."
label: "A reference for clinicians"
---

<div class="in-brief">
  <h2>In brief</h2>
  <div class="in-brief-grid">
    <div><b>What it is</b><span>A self-reported symptom diary. Short check-ins several times a day, each compared with the patient's own rolling median. It is not a medical device.</span></div>
    <div><b>What the scores are</b><span>The patient's own ratings, from 0 to 10 for every mind and body measure. They aren't a validated scale and don't replace one.</span></div>
    <div><b>What it can show</b><span>Sustained shifts from baseline, time-of-day and day-of-week patterns, what follows a poor night, and how measures moved around a logged medication or therapy change.</span></div>
    <div><b>What it can't</b><span>Diagnose, explain cause, or alert anyone. Thin logging hides findings, so no findings does not mean no symptoms.</span></div>
  </div>
  <div class="paper-quote">
    <p>From page 1 of the sample report (made-up data)</p>
    <p class="pq-line">Anxiety decreased by 2.7 points in the 21 days after &ldquo;Increased sertraline to 150mg&rdquo;</p>
    <p>(12 logged days before, 20 after). Clear. Correlation is not causation.</p>
  </div>
  <div class="cta-row">
    <a class="btn btn-primary" href="/symetric-sample-report-basic.pdf" target="_blank" rel="noopener">Open the sample report<span class="sr-only"> (PDF, opens in a new tab)</span></a>
    <a class="btn btn-ghost" href="/for-your-gp">The two-minute version</a>
  </div>
</div>

A patient of yours may have sent you this page, or handed you a symetric report at an appointment. This document sets out what the app measures, the reasoning and published evidence behind how it's built, and what it deliberately does not claim. It describes the approach at the level a clinician needs to weigh the report, not the underlying implementation.

Where we cite clinical evidence, we have drawn it from the populations who actually use this app: ADHD, autism, mood disorders, POTS, ME/CFS, long COVID and hypermobility spectrum disorders.

**What it is not:** symetric is not a medical device. It is a personal record-keeping tool that does not diagnose, advise or treat, and it does not monitor patients or alert anyone.

**The one sentence version:** symetric runs no machine learning and no population level medical models. Everything it detects is a personal baseline comparison, computed with standard statistical methods, over data the patient logged about themselves. Nothing is inferred from other people's data, and nothing constitutes a diagnosis.

---

<ol class="page-toc">
  <li><a href="#1-what-the-app-measures">1. What the app measures</a></li>
  <li><a href="#2-why-frequent-check-ins-rather-than-one-retrospective-form">2. Why frequent check-ins</a></li>
  <li><a href="#3-personal-baselines-not-population-norms">3. Personal baselines, not population norms</a></li>
  <li><a href="#4-how-patterns-are-detected">4. How patterns are detected</a></li>
  <li><a href="#5-connections-between-domains">5. Connections between domains</a></li>
  <li><a href="#6-what-this-can-and-cannot-tell-you">6. What this can and cannot tell you</a></li>
  <li><a href="#7-when-self-monitoring-is-a-bad-idea">7. When self-monitoring is a bad idea</a></li>
  <li><a href="#8-where-the-computation-runs-and-how-data-is-handled">8. Where the computation runs</a></li>
  <li><a href="#9-a-note-on-optional-cycle-logging">9. Optional cycle logging</a></li>
  <li><a href="#references">References</a></li>
</ol>

## 1. What the app measures

Everything logged is self reported, on a schedule the patient sets rather than one the app imposes.

**Mind domains.** Up to eight (mood, energy, anxiety, concentration, irritability, social battery, sensory overwhelm, motivation). Patients select between two and eight to track. Logged several times a day, at about 20 seconds per check in.

**Sleep.** Logged once daily regardless of which mind domains are selected: a subjective sleep quality rating plus an optional hours slept figure.

**Body domains (optional).** Nine symptom domains (fatigue across the day, joint and muscle pain, widespread pain, joint instability, breathlessness, orthostatic symptoms, gut symptoms, brain fog, end of day exhaustion) and seven loggable events (joint subluxation, presyncope episode, headache onset, crash, reaction, injury or strain, palpitations), for patients who opt in. End of day exhaustion is asked every evening; the rest are chosen by the patient, and an optional morning check-in repeats up to four of them on waking so morning and evening readings can be compared. Pain and instability can be located on a body map, and pain and breathlessness described with character words (for example aching, burning, electric or shooting), which the report lists by date alongside the scores.

**Day 1 cycle logging (optional).** The date a period starts, and nothing else. The app counts days since that date and resets on the next entry. It does not estimate cycle phase and does not predict a next date. Once two or more Day 1s are logged, it compares the patient's scores around those dates with their other days (section 9).

**Medication and intervention markers.** Dose changes, therapy sessions and other life events, logged as dated markers on the same timeline as the symptom data rather than in a separate log.

---

## 2. Why frequent check ins rather than one retrospective form

The design follows Ecological Momentary Assessment (EMA), the research methodology of repeated real time sampling of a person's state in their own environment, close to the moment it occurs, rather than asking them to reconstruct it later from memory [1].

The problem this addresses is well characterised. Retrospective symptom recall is systematically distorted rather than merely noisy: recall of depressive symptoms on the PHQ-9 is disproportionately weighted towards peak and most recent experiences rather than towards the true average across the recall window [2]. The distortion compounds in conditions where the symptoms themselves are unstable. Intensive longitudinal sampling in long COVID found substantial variation in core symptoms both within a single day and between days [3], which means a patient asked to summarise the last three months is being asked to average a quantity that has no stable value, under time pressure, from memory.

EMA is not free of trade offs, and its validity is conditional on design [1]. The dominant constraint is participant burden: across research fields, compliance falls as instruments lengthen and as per prompt effort rises [4], and momentary state itself predicts adherence, so the patients whose data would be most informative are often the least able to sustain a heavy protocol [5]. This is why the short check in is a deliberate design constraint rather than a convenience.

**Implementation.** Check ins are scheduled several times per day, at a user configurable frequency, inside user chosen waking hours set during onboarding. Each is prompted in the moment. Check in windows are timezone aware and allow a short grace period for a late entry, so a delayed response is neither silently dropped nor miscounted.

---

## 3. Personal baselines, not population norms

Every deviation the app flags is relative to that patient's own recent history. There is no population norm, no age or sex adjusted reference range, and no externally sourced cut off anywhere in the system. There is no concept of "normal"; only "normal for this person, recently".

This is a deliberate alignment with the idiographic tradition in intensive longitudinal research, which has grown substantially over the last decade in response to a recurring finding: relationships estimated across a population frequently fail to describe any particular individual within it [6,7]. The same logic underpins N-of-1 methodology, where the individual is the unit of analysis and each patient serves as their own control [8].

The baseline is calculated as a **median** of the patient's own recent scores, rather than a mean, deliberately. A mean is dragged by a single severe flare day; a median largely ignores it. In populations where day to day symptom variability is high and a very bad day is a routine rather than exceptional event, this matters. Within person variability in fatigue, pain, dizziness and cognitive symptoms is substantial and well documented in long COVID [3], and momentary sampling in people with a history of COVID-19 infection detects real world ache and fatigue attributable to long COVID rather than to baseline mental health [9]. A measure of central tendency that is sensitive to single extreme values would misrepresent that population's typical state.

Baselines are recalculated weekly as the median of the last 30 days, once at least 14 days have been logged, so they stay current without being moved by any single day. A new patient is not asked to estimate their own baseline: each domain starts from a neutral placeholder, which is superseded by their real check in history once enough of it exists. An estimate made before anything has been logged was found to produce a number no one could stand behind.

---

## 4. How patterns are detected

The app looks for a set of well established shapes in a patient's own logged history: a meaningful, sustained shift away from their personal baseline in one area; a large swing within a single day; a recurring back and forth over a short window; and, where there's enough data, a tendency for a domain to run higher or lower at a particular time of day. It also looks at day of week, next-day relationships (including after short or poor nights), rare days, how domains move around logged events and medication changes, and, for patients who track it, the days around cycle Day 1.

Two things are worth being precise about.

**Every pattern must clear a data sufficiency bar before it is ever shown.** Missing data in EMA is not missing at random. A recent meta-analysis update covering 285 samples and more than 17,000 participants found compliance averaging around 72%, declining over time, and varying systematically with participant characteristics and study design, such that non-response is itself informative and biases naive analyses [15]. Compliance also declines as protocols lengthen and intensify [4], and is predicted by momentary stress and low mood [5]. In a fatiguing illness this is not a marginal effect: data density falls exactly when symptoms are worst, which is exactly when the data would matter most. symetric responds to this by suppressing rather than reporting. Below a minimum coverage a pattern is withheld entirely. Just above it, the pattern is shown marked Early (limited coverage) and kept out of every summary.

**Low effort entries are marked, not hidden.** On a difficult day a patient can switch on Comfort mode, which among other things lets them record a check in as "nothing unusual" in one tap, which records each domain at that patient's own baseline. These entries are flagged as such, count towards coverage because they are genuine data points, and a pattern whose window is more than half one-tap entries cannot be graded Clear. The report states how many entries were made this way.

**Instability is treated as a finding in its own right**, not as noise around a mean. Instability in negative affect predicts depressive and generalised anxiety symptoms even after controlling for the intensity of that affect, meaning the fluctuation itself carries information the average does not [12]. In bipolar disorder, mood instability metrics derived from repeated sampling stratify individuals and track outcomes independently of episode based measures [13]. In ADHD, a systematic review of momentary sampling studies found emotion dysregulation to be reliably observable as within day fluctuation and related to functional impairment, in a way that trait level questionnaire ratings do not capture [14].

Where the app can detect enough check ins across enough days, it also looks at whether a domain tends to run differently at particular times of a patient's own day, since time of day is a genuine and often overlooked source of variation in these conditions. In POTS, the orthostatic heart rate increment itself varies markedly by time of day: in one paediatric cohort, diagnostic criteria were met far more often in the morning than the afternoon or evening [10]. In ME/CFS and post-COVID fatigue syndrome, prospective study of sleep and rhythm parameters shows altered circadian organisation relative to controls [11]. A patient asked at a single clinic appointment how their symptoms are will therefore give an answer partly determined by the hour at which they were asked.

When a shift shows up across several domains at once, it's surfaced with more prominence than a single domain moving on its own. This is ordinary differential reasoning rather than statistical inference: a change appearing across several systems at once is more likely to reflect something worth clinical attention, and it maps onto a well documented problem in exactly these conditions, that presentations spanning multiple systems are the ones most often missed or delayed. In myalgic encephalomyelitis and long COVID, patients report symptom burden spanning multiple physiological systems alongside prolonged and adversarial diagnostic pathways [19]. In hypermobile Ehlers-Danlos syndrome, the mean time to diagnosis has been found to exceed ten years, with pain and fatigue the symptoms that most commonly initiated the search [20]. An Australian POTS registry recorded a comparable picture of high multi-system symptom burden and a protracted diagnostic journey [21]. This weighting is arithmetic applied only to patterns already detected by the rules above. It is not machine learned, and it makes no claim that any domain is medically more important than another in general, only that co-occurrence across systems is worth putting first.

---

## 5. Connections between domains

Where the app looks at whether two tracked domains move together, it uses standard inferential statistics, a correlation coefficient with a genuine significance test, computed the same way any standard statistical package would, rather than a bespoke heuristic. A relationship is only reported once there is enough overlapping data behind it and the relationship is both strong and statistically significant. A connection is also checked for consistency against the same window from the prior month, as a lightweight replication check within one person's own data.

**The underlying statistics are never shown to the patient.** This is a deliberate design rule, not an oversight. The interface surfaces only a qualitative direction, such as "tend to move together", and a confidence label. High frequency health measurement generates a very large number of testable pairwise relationships, and the resulting multiplicity means that conventional significance thresholds applied naively will produce false positives at a rate that is easy to underestimate and easy to present as discovery [16]. Separately, digital phenotyping and digital mental health measures have a documented record of poor replicability and inconsistent reporting, such that no digital marker for mood disorders is currently validated for clinical use [17]. Withholding the raw statistic avoids a lay reader misreading a correlation coefficient as a percentage or a probability, and avoids presenting a threshold gated pattern in one person's self reported history with the visual authority of a clinical measurement.

**Sleep is treated differently, deliberately**, as a comparison between how a domain looks on the patient's better sleep days against their worse ones, rather than a continuous correlation. The clinical question a patient and clinician actually want answered is whether a symptom is worse after a bad night, not how linearly it tracks sleep quality across its full range. The evidence for directionality is stronger in some of these populations than others, and the product's language reflects that: in bipolar disorder, intensive longitudinal sampling shows sleep and mood influencing one another dynamically, with sleep change carrying prospective information about mood state [18]; in ME/CFS and post-COVID fatigue syndrome, disrupted sleep and altered circadian organisation are consistent, well documented features [11], though momentary sampling work has not yet established directionality in those conditions specifically. symetric presents this comparison as an association observed within that patient's own data, never as a causal claim.

Reduced need for sleep, as distinct from insomnia, is a recognised feature of hypomanic and manic states and one of the more reliable prodromal signals detectable by repeated self report [13,18]. Where the app detects energy running higher than usual on days following poor sleep, that specific combination is treated as worth surfacing prominently, as a prompt for clinical attention rather than an assertion about cause.

---

## 6. What this can and cannot tell you

This section is stated as plainly in the product as it is here.

**Nothing here is a diagnosis, a risk score, or a clinical measurement.** Every pattern shown is a comparison against one person's own recent history, and the thresholds behind it are set conservatively, with unreliable patterns suppressed rather than displayed anyway.

**Correlation is not causation**, and the product does not imply otherwise. The interface language is deliberately non-causal, and the underlying statistics are withheld precisely so they cannot be mistaken for something more definitive than they are [16,17].

**All of it depends on logging adherence.** A pattern that is real but under-logged is withheld, or shown as Early and kept out of the summary, rather than shown with false confidence. symetric is therefore tuned to under-report rather than over-report. This is the correct failure direction for a tool that may end up in a consultation, but it does mean sparse loggers will see fewer patterns, and more of them marked Early. Given what is known about differential attrition in momentary sampling [15], an absence of findings should not be read as an absence of symptoms, particularly in a fatiguing illness where the worst periods are the least likely to be logged.

**Everything is single subject.** There is no comparison against other users, no population baseline and no epidemiological data anywhere in the pipeline. Every figure in a symetric report is computed from, and compared against, that one patient's logged history.

**Clinicians are not obliged to take the report at face value, and should not.** A systematic review of how health care professionals actually use patient generated health data from consumer grade devices found that its value in the clinic depends heavily on whether the provenance and completeness of the data are legible to the reader, and that unexplained or unqualified figures are the main reason such data is discounted [22]. Surveyed professionals are broadly positive about app derived data whilst consistently naming reliability, interpretability and workflow fit as the conditions for using it [23]. symetric's response is the approach described throughout this document: every pattern is shown with the evidence behind it, and findings resting on insufficient data are withheld, and those resting on thin data are labelled Early and kept out of the summary.

**The app is not a substitute for clinical judgement**, and the report is not a clinical instrument. Its intended function is closer to that of a structured symptom diary: giving the consultation a legible, dated, self reported record in place of unaided recall. Structured patient reported data used this way has a reasonable evidence base for improving symptom detection and the quality of clinician and patient communication, whilst the evidence for direct effects on clinical outcomes remains more mixed and implementation dependent [24,25].

---

## 7. When self-monitoring is a bad idea

Asking someone to rate their symptoms several times a day is not a neutral act, and a clinician is entitled to ask whether it does harm. The evidence is reassuring on average, incomplete, and silent on some of the people who use this app.

**On average, monitoring does not appear to move symptoms.** A meta-analysis of eight randomised trials (1,230 participants) of daily or weekly mood monitoring in depression and bipolar disorder, each against a control without monitoring, found that it neither significantly worsened nor improved mood [29]. Those protocols included clinician feedback, and none sampled several times a day. At that frequency the controlled evidence is short term. In a randomised trial of 184 bereaved adults, rating grief reactions five times a day for two weeks made no difference to grief, post-traumatic or depressive symptoms against a waitlist, and clinically reliable worsening of grief occurred in 2 of 66 who monitored and 3 of 89 who waited [30].

**A minority report harm, and it is badly counted.** In a systematic review of 77 studies of mood monitoring in depression and bipolar disorder, only 15 reported adverse events at all. Where they did, pooled prevalence was 4% for increased burden or stress and 2% for worsening mood, and the authors could not separate an effect of monitoring from the expected course of a relapsing condition [31]. Qualitative studies describe what that minority experience: an unwelcome reminder of illness, rumination over low scores and preoccupation with the data, with evidence of temporary rather than persistent distress [32]. In interviews with 33 people living with long COVID, some found that tracking sharpened their attention to symptoms and raised anxiety, and stopped for that reason [33].

**For health anxiety the concern is reasonable but untested.** We found no study of a symptom tracker in people with illness anxiety or somatic symptom disorder. The nearest evidence concerns checking behaviour rather than rating: a systematic review found few studies in illness anxiety, among them one experiment in a non-clinical sample in which a week of increased health-related safety behaviours raised health anxiety [34]. Whether a brief scheduled rating acts like checking has not been studied.

**What is not known.** We found no controlled evidence on rating several times a day sustained over months, none on who is likely to be harmed, and none specific to ME/CFS, anxiety disorders or adult chronic pain. Caution in those groups is clinical judgement, not an established finding.

**What the app does and does not do about it.** Check-ins can be cut to two a day, paused, or stopped, and nothing penalises a gap. The app does not screen for who should not use it, and it does not notice if monitoring is making someone worse. If a patient seems more preoccupied with symptoms since starting, that is a reason to suggest fewer check-ins, or none.

---

## 8. Where the computation runs, and how data is handled

Pattern detection, the personal baseline and the report itself are all computed on the patient's device; nothing is computed server side from the patient's entries. No data is sent to a language model or to any third party for interpretation.

Entries are stored in an encrypted, per account database, access isolated so that no other user and no unauthenticated request can reach them. Nothing is sold, shared or used for advertising. Nothing is used for research today; from 2027 a patient may be invited to opt in to sharing de-identified entries with a research partner.

This is not a trivial commitment in context. A cross sectional analysis of 20,991 mHealth apps found that 88% contained code capable of collecting user data, with the majority of collection operations routing to third parties, and fewer than half of observed data transmissions matching the app's own stated privacy policy [26]. In women's health apps specifically, a scoping review found that only 70% displayed a privacy policy at all and 13% began collecting data before obtaining consent [27]. Clinicians assessing whether to recommend any symptom tracking tool should treat data handling as a first order question rather than a footnote.

Check ins and sleep entries also record whether they were edited, how many times, and when the last edit was made, so a revised entry is distinguishable from one made at the time. The earlier values are not kept. This matters for anyone reading the record as evidence.

---

## 9. A note on optional cycle logging

Day 1 cycle logging records only the date a period starts. The app counts days elapsed and resets on the next entry. It does not model phase and does not predict.

From the logged dates alone, and only once at least two Day 1s exist, the app makes two descriptive comparisons: each area's mean within three days either side of a Day 1 against all other days, and the seven days before a Day 1 that closes a completed cycle (15 to 45 days long) against the rest of that cycle. A difference is shown only above a minimum number of days in each group and a minimum size. The full report also lists the length of each logged cycle. Days are counted back from a logged Day 1, never forward to an assumed one.

The reason for including it at all is that cycle timing is a genuine and under-recognised source of structured symptom variation in the conditions this app is most used for. A retrospective analysis of prospectively collected symptom tracking data from 948 users with long COVID, myalgic encephalomyelitis or both found that symptoms worsened around menstruation, and that users of combined hormonal contraception reported a lower overall symptom burden [28]. That analysis is a preprint and has not completed peer review, and it is cited here as an indication of why the field is worth logging rather than as settled evidence.

---

## A note on terminology

"EMA" is ambiguous and worth disambiguating for readers who encounter it in the source material.

**Ecological Momentary Assessment** is the research methodology described in section 2, and is the sense used throughout this document.

**Exponential moving average** is a smoothing technique weighted towards recent values, and is not used anywhere in symetric. Baselines use a rolling median, which disregards a single extreme day rather than continuing to be pulled by it with diminishing weight over time.

---

## References

1. Stone AA, Schneider S, Smyth JM. Evaluation of pressing issues in ecological momentary assessment. *Annual Review of Clinical Psychology*. 2023;19(1):107-131. doi:10.1146/annurev-clinpsy-080921-083128

2. Horwitz AG, Zhao Z, Sen S. Peak-end bias in retrospective recall of depressive symptoms on the PHQ-9. *Psychological Assessment*. 2023;35(4):378-381. doi:10.1037/pas0001219

3. Burton C, Dawes H, Goodwill S, Thelwell M, Dalton C. Within and between-day variation and associations of symptoms in Long Covid: intensive longitudinal study. *PLOS ONE*. 2023;18(1):e0280343. doi:10.1371/journal.pone.0280343

4. Wrzus C, Neubauer AB. Ecological momentary assessment: a meta-analysis on designs, samples, and compliance across research fields. *Assessment*. 2023;30(3):825-846. doi:10.1177/10731911211067538

5. Tate AD, Fertig AR, de Brito JN, Ellis JM, Carr CP, Trofholz A, et al. Momentary factors and study characteristics associated with participant burden and protocol adherence: ecological momentary assessment. *JMIR Formative Research*. 2024;8:e49512. doi:10.2196/49512

6. Andreoli G, Rafanelli C, Hofmann SG, Casu G. A systematic scoping review of fully idiographic network analysis in mental health. *Cognitive Therapy and Research*. 2025;50(4):727-749. doi:10.1007/s10608-025-10674-2

7. Cerit M, Lee AY, Hancock J, Miner A, Cho M, Muise D, et al. Person-specific analyses of smartphone use and mental health: intensive longitudinal study. *JMIR Formative Research*. 2025;9:e59875. doi:10.2196/59875

8. Natesan Batley P, McClure EB, Brewer B, Contractor AA, Batley NJ, Hedges LV, et al. Evidence and reporting standards in N-of-1 medical studies: a systematic review. *Translational Psychiatry*. 2023;13:263. doi:10.1038/s41398-023-02562-8

9. Mason TB, Dolgon-Krutolow A, Lee D, Knight TK, Lee R, Herzig SE, et al. Ecological momentary assessment of physical symptoms among patients with a history of COVID-19 infection: towards understanding long covid and the role of mental health symptoms. *Psychology & Health*. 2026:1-17. doi:10.1080/08870446.2025.2612038

10. Cai H, Wang S, Zou R, Li F, Zhang J, Wang Y, et al. Diagnostic value of diurnal variability of orthostatic heart rate increment in children and adolescents with POTS. *Frontiers in Pediatrics*. 2021;9:644461. doi:10.3389/fped.2021.644461

11. Zeron-Rugerio MF, Zaragoza MC, Domingo JC, Sanmartin-Sentanes R, Alegre-Martin J, Castro-Marrero J, et al. Sleep and circadian rhythm alterations in myalgic encephalomyelitis/chronic fatigue syndrome and post-COVID fatigue syndrome and its association with cardiovascular risk factors: a prospective cohort study. *Chronobiology International*. 2024;41(8):1104-1115. doi:10.1080/07420528.2024.2380020

12. Sultson H, Murd C, Havik M, Konstabel K. Negative affect instability predicts elevated depressive and generalized anxiety disorder symptoms even when negative affect intensity is controlled for: an ecological momentary assessment study. *Frontiers in Psychology*. 2024;15:1371115. doi:10.3389/fpsyg.2024.1371115

13. Sperry SH, Yocum AK, McInnis MG. Mood instability metrics to stratify individuals and measure outcomes in bipolar disorder. *Nature Mental Health*. 2024;2(9):1111-1119. doi:10.1038/s44220-024-00291-5

14. Poetar C, Nistor A. Ecological momentary assessment of emotion dysregulation in attention-deficit/hyperactivity disorder: a systematic review. *Psychiatric Quarterly*. 2026. doi:10.1007/s11126-026-10291-6

15. Drexl K, Ralisa V, Rosselet-Amoussou J, Wen CK, Urben S, Plessen KJ, et al. Readdressing the ongoing challenge of missing data in youth ecological momentary assessment studies: meta-analysis update. *Journal of Medical Internet Research*. 2025;27:e65710. doi:10.2196/65710

16. Haines TP, Beare R, Srikanth V. Research Note: re-examining the issue of false positives (statistical type 1 errors) in the era of big data and high-frequency health measurement technologies. *Journal of Physiotherapy*. 2023;69(4):278-282. doi:10.1016/j.jphys.2023.08.003

17. Birk RH, Samuel G. Digital phenotyping for mental health: reviewing the challenges of using data to monitor and predict mental health problems. *Current Psychiatry Reports*. 2022;24(10):523-528. doi:10.1007/s11920-022-01358-9

18. Lewis KJS, Tilling K, Gordon-Smith K, Saunders KEA, Di Florio A, Jones L, et al. The dynamic interplay between sleep and mood: an intensive longitudinal study of individuals with bipolar disorder. *Psychological Medicine*. 2023;53(8):3345-3354. doi:10.1017/S0033291721005377

19. Mansoubi M, Richards T, Ainsworth-Wells M, Fleming R, Leveridge P, Shepherd C, et al. Understanding symptom clusters, diagnosis and healthcare experiences in myalgic encephalomyelitis/chronic fatigue syndrome and long COVID: a cross-sectional survey in the UK. *BMJ Open*. 2025;15(4):e094658. doi:10.1136/bmjopen-2024-094658

20. Halverson CM, Cao S, Perkins SM, Francomano CA. Comorbidity, misdiagnoses, and the diagnostic odyssey in patients with hypermobile Ehlers-Danlos syndrome. *Genetics in Medicine Open*. 2023;1(1):100812. doi:10.1016/j.gimo.2023.100812

21. Seeley M, Wilson G, Ong E, Langdon A, Chieng J, Bailey D, et al. Symptom burden, quality of life, and diagnostic journey of people with postural orthostatic tachycardia syndrome, Australia, 2021-24: a descriptive patient registry data study. *Medical Journal of Australia*. 2025;223(3):159-160. doi:10.5694/mja2.52710

22. Guardado S, Karampela M, Isomursu M, Grundstrom C. Use of patient-generated health data from consumer-grade devices by health care professionals in the clinic: systematic review. *Journal of Medical Internet Research*. 2024;26:e49320. doi:10.2196/49320

23. Bruckner S, Sadare O, Fesl S, Scheibe M, Lang C, Gilbert S. Attitudes of healthcare professionals and researchers toward wearable and app derived patient generated health data. *npj Digital Medicine*. 2025;8:186. doi:10.1038/s41746-025-01568-4

24. Anderson M, van Kessel R, Wood E, Stokes A, Fistein J, Porter I, et al. Understanding factors impacting patient-reported outcome measures integration in routine clinical practice: an umbrella review. *Quality of Life Research*. 2024;33(10):2611-2629. doi:10.1007/s11136-024-03728-7

25. Bonsel JM, Itiola AJ, Huberts AS, Bonsel GJ, Penton H. The use of patient-reported outcome measures to improve patient-related outcomes: a systematic review. *Health and Quality of Life Outcomes*. 2024;22:101. doi:10.1186/s12955-024-02312-4

26. Tangari G, Ikram M, Ijaz K, Kaafar MA, Berkovsky S. Mobile health and privacy: cross sectional study. *BMJ*. 2021;373:n1248. doi:10.1136/bmj.n1248

27. Alfawzan N, Christen M, Spitale G, Biller-Andorno N. Privacy, data sharing, and data security policies of women's mHealth apps: scoping review and content analysis. *JMIR mHealth and uHealth*. 2022;10(5):e33735. doi:10.2196/33735

28. Goodship A, Preston R, Hicks JT, Getreu N, O'Neill H, Leeming H, et al. Digital health app data reveals an effect of ovarian hormones on long COVID and myalgic encephalomyelitis symptoms. *medRxiv* [preprint]. 2025. doi:10.1101/2025.01.24.25321092

29. Astill Wright L, Shajan G, Purewal D, Stone J, Majid M, Guo B, et al. Mood monitoring, mood tracking, and ambulatory assessment interventions in depression and bipolar disorder: systematic review and meta-analysis of randomized controlled trials. *JMIR Mental Health*. 2026;13:e84020. doi:10.2196/84020

30. Franzen M, Lenferink LIM. Exploring reactivity effects of self-monitoring prolonged grief reactions in daily life: a randomized waitlist-controlled trial using experience sampling methodology. *Internet Interventions*. 2025;42:100877. doi:10.1016/j.invent.2025.100877

31. Astill Wright L, Monk-Cunliffe J, Guo B, Morriss R. Adverse events of mood monitoring and ambulatory assessment in depression and bipolar disorder: systematic review and meta-analysis. *JMIR Mental Health*. 2025;12:e79500. doi:10.2196/79500

32. Astill Wright L, Majid M, Shajan G, Momoh G, Patil R, Rawsthorne M, et al. The user experience of ambulatory assessment and mood monitoring in depression: a systematic review & meta-synthesis. *npj Digital Medicine*. 2025;8:737. doi:10.1038/s41746-025-02118-8

33. Algera E, Maukner AC, van Dorth J, Alblas MC, Sobel J, de Vries DH. 'I do take the number seriously, but I don't let my moods depend on it': negotiating self-tracking data with people living with long COVID in the Netherlands, Austria and Switzerland. *Sociology of Health & Illness*. 2025;47(8):e70102. doi:10.1111/1467-9566.70102

34. Hofschröer V, Vivell MB, Vocks S, Hartmann AS. Short-term functions and long-term consequences of body checking as a transdiagnostic phenomenon across eating disorders, body dysmorphic disorder, and illness anxiety disorder: a systematic review. *Journal of Eating Disorders*. 2025;13:281. doi:10.1186/s40337-025-01462-0

---

*This document describes the general approach as currently implemented. Exact thresholds and implementation detail are available on request for clinicians or researchers who need them for a specific clinical or validation purpose. [Ask for them here](/support?reason=clinician#contact), and please leave out anything that identifies a patient.*
