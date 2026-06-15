/* =====================================================================
   IRTAcademy — Meta-Analysis Workflow data model
   The entire site renders from this array, so adding a step or a tool
   is just an edit here. Each tool has an official source link.
   ===================================================================== */

const WORKFLOW = [
  {
    id: "idea",
    n: 1,
    short: "Idea",
    title: "Find a valid idea & check it",
    aim: "Define an answerable question and confirm no one has already answered it.",
    example: { text: "PICO — In adults with type 2 diabetes (P), does adding an SGLT2 inhibitor to metformin (I) versus metformin alone (C) lower HbA1c at 6 months (O)? A PROSPERO check found no existing review, so the protocol was registered." },
    body: "Frame the question with a structured format (PICO / PICOS), then scan the registries and databases for existing or ongoing reviews. A protocol registered up front protects you from bias and duplication.",
    tips: [
      "Write the question in PICO before anything else.",
      "Search PROSPERO + Cochrane to confirm novelty.",
      "Register your protocol before screening begins."
    ],
    tools: [
      { name: "PROSPERO", desc: "International prospective register of systematic reviews — check for duplicates & register your protocol.", url: "https://www.crd.york.ac.uk/prospero/" },
      { name: "Cochrane Library", desc: "Search existing systematic reviews and protocols.", url: "https://www.cochranelibrary.com/" },
      { name: "PubMed", desc: "Scope the primary literature and gauge study volume.", url: "https://pubmed.ncbi.nlm.nih.gov/" },
      { name: "Epistemonikos", desc: "Database of reviews & broad evidence to test novelty.", url: "https://www.epistemonikos.org/" },
      { name: "OSF Registries", desc: "Register protocols for non-Cochrane / non-clinical reviews.", url: "https://osf.io/registries" },
      { name: "CEBM — PICO guide", desc: "Centre for Evidence-Based Medicine guidance on framing questions.", url: "https://www.cebm.ox.ac.uk/resources/ebm-tools/asking-focused-questions" }
    ]
  },
  {
    id: "search",
    n: 2,
    short: "Search",
    title: "Build a search strategy & search databases",
    aim: "Design a sensitive, reproducible search and run it across multiple databases.",
    example: { text: "Controlled vocabulary + synonyms combined with Boolean logic, then run in PubMed, Embase and CENTRAL — 1,284 records retrieved.", code: "(\"Diabetes Mellitus, Type 2\"[Mesh] OR \"T2DM\") AND metformin AND (\"SGLT2 inhibitor\" OR empagliflozin OR dapagliflozin) AND (HbA1c OR \"glycated haemoglobin\")" },
    body: "Combine controlled vocabulary (MeSH/Emtree) with free-text terms and Boolean logic. Search at least two or three databases plus trial registries, then translate the syntax for each platform and document everything for PRISMA.",
    tips: [
      "Use MeSH/Emtree + synonyms + Boolean operators.",
      "Search ≥2 databases plus a trials registry.",
      "Save every search string and date for reporting."
    ],
    tools: [
      { name: "PubMed / MEDLINE", desc: "Core biomedical database with MeSH indexing.", url: "https://pubmed.ncbi.nlm.nih.gov/" },
      { name: "Embase", desc: "Broad biomedical & pharmacology coverage (Emtree).", url: "https://www.embase.com/" },
      { name: "Cochrane CENTRAL", desc: "Trials register — key for clinical meta-analyses.", url: "https://www.cochranelibrary.com/central" },
      { name: "Scopus", desc: "Multidisciplinary abstract & citation database.", url: "https://www.scopus.com/" },
      { name: "Web of Science", desc: "Citation indexing and cited-reference searching.", url: "https://www.webofscience.com/" },
      { name: "ClinicalTrials.gov", desc: "Find ongoing & unpublished trials (grey literature).", url: "https://clinicaltrials.gov/" },
      { name: "MeSH Browser", desc: "Look up controlled vocabulary terms.", url: "https://www.ncbi.nlm.nih.gov/mesh/" },
      { name: "Polyglot Search Translator", desc: "Convert a search string between database syntaxes.", url: "https://sr-accelerator.com/#/polyglot" },
      { name: "Yale MeSH Analyzer", desc: "Build a term-by-article grid to refine searches.", url: "https://mesh.med.yale.edu/" }
    ]
  },
  {
    id: "screening",
    n: 3,
    short: "Screening",
    title: "Screen records",
    aim: "Remove duplicates, then screen titles/abstracts and full texts against eligibility criteria.",
    example: { text: "1,284 records → 312 duplicates removed → 972 titles/abstracts screened by 2 independent reviewers → 58 full texts assessed → 14 studies included; 23 conflicts resolved by a third reviewer." },
    body: "Import all records, deduplicate, and screen in two stages with two independent reviewers. Dedicated tools track decisions, resolve conflicts, and auto-generate the numbers for your PRISMA flow diagram.",
    tips: [
      "Deduplicate before screening.",
      "Use two independent reviewers + a conflict resolver.",
      "Record reasons for full-text exclusions."
    ],
    tools: [
      { name: "Rayyan", desc: "Free collaborative title/abstract screening with blinding.", url: "https://www.rayyan.ai/" },
      { name: "Covidence", desc: "End-to-end screening, extraction & RoB (Cochrane-recommended).", url: "https://www.covidence.org/" },
      { name: "Abstrackr", desc: "Free screening tool with machine-learning prioritisation.", url: "http://abstrackr.cebm.brown.edu/" },
      { name: "Zotero", desc: "Reference manager with duplicate detection — free.", url: "https://www.zotero.org/" },
      { name: "SR-Accelerator Deduplicator", desc: "Fast, standalone deduplication of citation libraries.", url: "https://sr-accelerator.com/#/deduplicator" }
    ]
  },
  {
    id: "extraction",
    n: 4,
    short: "Extraction",
    title: "Extract data",
    aim: "Pull study characteristics and outcome data into a structured, piloted form.",
    example: { text: "One extracted row — Smith 2021 · RCT · n = 240 · metformin + empagliflozin vs metformin · mean HbA1c change −0.8% (SD 0.4) vs −0.3% (SD 0.5) · 24 weeks of follow-up." },
    body: "Design and pilot an extraction form, then have two reviewers extract independently. Capture effect-size ingredients (means, SDs, events, n) and digitise data from figures when tables aren't reported.",
    tips: [
      "Pilot the form on 2–3 studies first.",
      "Extract in duplicate; reconcile differences.",
      "Digitise graphed data rather than guessing."
    ],
    tools: [
      { name: "Covidence", desc: "Customisable extraction templates linked to screening.", url: "https://www.covidence.org/" },
      { name: "SRDR+", desc: "Free AHRQ systematic review data repository & extraction tool.", url: "https://srdrplus.ahrq.gov/" },
      { name: "WebPlotDigitizer", desc: "Extract numeric data from published graphs & plots.", url: "https://automeris.io/WebPlotDigitizer/" },
      { name: "Cochrane data forms", desc: "Template extraction & RoB forms from the Handbook.", url: "https://training.cochrane.org/handbook" },
      { name: "Google Sheets", desc: "Collaborative spreadsheet for custom extraction grids.", url: "https://sheets.google.com/" }
    ]
  },
  {
    id: "quality",
    n: 5,
    short: "Quality",
    title: "Assess quality & risk of bias",
    aim: "Judge the internal validity of each included study with a fit-for-design tool.",
    example: { text: "Smith 2021 judged with RoB 2 — randomisation: low · deviations from intervention: low · missing outcome data: some concerns · measurement: low · selective reporting: low → Overall: Some concerns." },
    body: "Choose the instrument that matches the study design — RoB 2 for randomised trials, ROBINS-I or Newcastle-Ottawa for non-randomised, QUADAS-2 for diagnostic accuracy — then visualise the judgments.",
    tips: [
      "Match the tool to the study design.",
      "Assess at the outcome level where required (RoB 2).",
      "Visualise with traffic-light & summary plots."
    ],
    tools: [
      { name: "RoB 2", desc: "Cochrane risk-of-bias tool for randomised trials.", url: "https://www.riskofbias.info/welcome/rob-2-0-tool" },
      { name: "ROBINS-I", desc: "Risk of bias in non-randomised studies of interventions.", url: "https://www.riskofbias.info/welcome/home/current-version-of-robins-i" },
      { name: "Newcastle-Ottawa Scale", desc: "Quality assessment for cohort & case-control studies.", url: "https://www.ohri.ca/programs/clinical_epidemiology/oxford.asp" },
      { name: "QUADAS-2", desc: "Quality assessment of diagnostic accuracy studies.", url: "https://www.bristol.ac.uk/population-health-sciences/projects/quadas/quadas-2/" },
      { name: "robvis", desc: "Generate publication-ready risk-of-bias plots.", url: "https://www.riskofbias.info/welcome/robvis-visualization-tool" }
    ]
  },
  {
    id: "meta",
    n: 6,
    short: "Meta-analysis",
    title: "Run the meta-analysis",
    aim: "Pool effect sizes, quantify heterogeneity, and explore it.",
    example: { text: "Random-effects pooling of 14 RCTs gives a mean difference in HbA1c of −0.52% (95% CI −0.61 to −0.43), I² = 47% (moderate heterogeneity); funnel plot symmetric, Egger's test p = 0.21." },
    body: "Choose a model (fixed vs random effects), compute the pooled estimate, and assess heterogeneity (I², τ²). Produce forest plots, run subgroup / sensitivity / meta-regression analyses, and check for publication bias (funnel plot, Egger's test).",
    tips: [
      "Pre-specify fixed vs random effects.",
      "Report I²/τ² and explore heterogeneity.",
      "Check small-study effects (funnel, Egger)."
    ],
    tools: [
      { name: "R: metafor", desc: "Powerful, free meta-analysis package for R.", url: "https://www.metafor-project.org/" },
      { name: "RevMan", desc: "Cochrane's review software with built-in meta-analysis.", url: "https://training.cochrane.org/online-learning/core-software/revman" },
      { name: "JASP", desc: "Free point-and-click stats with a meta-analysis module.", url: "https://jasp-stats.org/" },
      { name: "jamovi (MAJOR)", desc: "Free GUI stats; MAJOR module wraps metafor.", url: "https://www.jamovi.org/" },
      { name: "Comprehensive Meta-Analysis", desc: "Dedicated commercial meta-analysis software (CMA).", url: "https://www.meta-analysis.com/" },
      { name: "OpenMeta[Analyst]", desc: "Free open-source meta-analysis with a GUI.", url: "http://www.cebm.brown.edu/openmeta/" },
      { name: "Stata: meta", desc: "Built-in meta-analysis suite in Stata.", url: "https://www.stata.com/features/meta-analysis/" }
    ]
  },
  {
    id: "grade",
    n: 7,
    short: "GRADE",
    title: "Rate certainty with GRADE",
    aim: "Grade the certainty of evidence per outcome and summarise it.",
    example: { text: "Outcome “HbA1c reduction”: starts High (RCT evidence) → downgraded one level for inconsistency (I² = 47%) → final certainty: Moderate, recorded in a Summary of Findings table." },
    body: "Apply GRADE to rate each outcome's certainty (high → very low) across risk of bias, inconsistency, indirectness, imprecision, and publication bias, then build a Summary of Findings table.",
    tips: [
      "Rate certainty per outcome, not per study.",
      "Document every up/downgrade decision.",
      "Produce a Summary of Findings table."
    ],
    tools: [
      { name: "GRADEpro GDT", desc: "Build evidence profiles & Summary of Findings tables.", url: "https://www.gradepro.org/" },
      { name: "GRADE Handbook", desc: "Official handbook for applying the GRADE approach.", url: "https://gdt.gradepro.org/app/handbook/handbook.html" },
      { name: "GRADE Working Group", desc: "Methodology, criteria, and training resources.", url: "https://www.gradeworkinggroup.org/" }
    ]
  },
  {
    id: "writing",
    n: 8,
    short: "Writing",
    title: "Academic writing & reporting",
    aim: "Report transparently against a recognised guideline and publish.",
    example: { text: "A results sentence: “Adding an SGLT2 inhibitor reduced HbA1c versus metformin alone (MD −0.52%, 95% CI −0.61 to −0.43; 14 RCTs, 4,210 participants; moderate-certainty evidence),” reported per PRISMA 2020 with a flow diagram." },
    body: "Write up against PRISMA 2020, include the flow diagram and checklist, manage references, and match the target journal's reporting standards. Use EQUATOR to find the right reporting guideline for your design.",
    tips: [
      "Follow PRISMA 2020 — checklist + flow diagram.",
      "Cite the protocol registration number.",
      "Use a reference manager from day one."
    ],
    tools: [
      { name: "PRISMA 2020", desc: "Reporting checklist & guidance for reviews.", url: "https://www.prisma-statement.org/" },
      { name: "PRISMA flow generator", desc: "Build the PRISMA 2020 flow diagram online.", url: "https://estech.shinyapps.io/prisma_flowdiagram/" },
      { name: "EQUATOR Network", desc: "Find the right reporting guideline for any design.", url: "https://www.equator-network.org/" },
      { name: "Zotero", desc: "Free reference manager & citation styles.", url: "https://www.zotero.org/" },
      { name: "Mendeley", desc: "Reference manager with Word/LibreOffice plug-in.", url: "https://www.mendeley.com/" },
      { name: "Cochrane Handbook", desc: "The definitive methods reference, end to end.", url: "https://training.cochrane.org/handbook" }
    ]
  }
];
