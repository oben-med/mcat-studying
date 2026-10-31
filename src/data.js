// ===== Course content =====
const SUBJ = {
  BC:{n:"Biochemistry", book:["OpenStax Biology 2e","https://openstax.org/details/books/biology-2e"]},
  BIO:{n:"Biology", book:["OpenStax Biology 2e","https://openstax.org/details/books/biology-2e"]},
  GC:{n:"General Chemistry", book:["OpenStax Chemistry 2e","https://openstax.org/details/books/chemistry-2e"]},
  OC:{n:"Organic Chemistry", book:["OpenStax Organic Chemistry","https://openstax.org/details/books/organic-chemistry"]},
  PHY:{n:"Physics", book:["OpenStax College Physics 2e","https://openstax.org/details/books/college-physics-2e"]},
  PS:{n:"Psych / Soc", book:["OpenStax Psychology 2e","https://openstax.org/details/books/psychology-2e"]},
  SKL:{n:"Skills & Strategy", book:null}
};
const LESSONS = [];
function L(id,s,t,n,c){LESSONS.push({id,s,t,n,c});}

// ---------- Skills ----------
L("skl-start","SKL","Start here: how the MCAT works and how to stop cramming",[
"4 sections: Chem/Phys (59 Q, 95 min), CARS (53 Q, 90 min), Bio/Biochem (59 Q, 95 min), Psych/Soc (59 Q, 95 min). About 7.5 hours including breaks.",
"Each section is scored 118–132; the total is 472–528. A 520 means averaging 130 per section, roughly the top 1–2% of test takers.",
"Biochem is the highest-yield subject: about 25% of Bio/Biochem AND about 25% of Chem/Phys. That's why this course starts with it while you're taking the class.",
"Cramming works for a midterm because the test is next week. The MCAT tests 6+ courses at once, months after you learned them. Memory you don't retrieve fades within days.",
"The fix is spaced retrieval: learn it once, then re-test yourself on a schedule. Every lesson here adds flashcards to your Review deck, and the deck brings them back right before you'd forget.",
"Rule 1: never skip reviews (30–45 min a day, even on light days). Rule 2: test yourself before you feel ready. Rule 3: every missed question goes in the Error Log with WHY you missed it.",
"The MCAT rewards applying ideas to unfamiliar passages. Content gets you to ~510; practice questions plus deep review get you to 520."
],[
["What section score do you need for a 520?","About 130 in each of the four sections (scale 118–132)."],
["Which subject appears in both Bio/Biochem and Chem/Phys?","Biochemistry, about 25% of each."],
["Why does cramming fail for the MCAT?","Memory without repeated retrieval fades in days; the MCAT tests months of material at once. Spaced retrieval keeps it."]]);

L("skl-cars","SKL","CARS strategy",[
"CARS: 9 passages, 53 questions, 90 minutes, about 10 minutes per passage. No outside knowledge is needed; every answer is supported by the passage.",
"Read for the author's main idea and tone, not details. After each paragraph, state its point in about 5 words. After the passage, state the author's thesis in one sentence.",
"Question types: Foundations of Comprehension (~30%: main idea, meaning of terms), Reasoning Within the Text (~30%: how claims support each other), Reasoning Beyond the Text (~40%: apply the ideas to new situations).",
"Wrong answers are often too extreme ('always', 'never', 'proves'), out of scope, opposite to the author, or true but not answering the question.",
"For every answer you pick, point to the line that supports it. Review every question, including ones you got right: why is the right answer right and each wrong one wrong?",
"CARS improves with daily practice over months, not with cramming. That's why it's in your plan almost every day."
],[
["CARS timing?","9 passages, 53 questions, 90 minutes: about 10 minutes per passage."],
["The three CARS skill categories and their weights?","Foundations of Comprehension 30%, Reasoning Within the Text 30%, Reasoning Beyond the Text 40%."],
["Common traits of wrong CARS answers?","Extreme wording, out of scope, opposite of the author's view, or true but irrelevant to the question."]]);

L("skl-math","SKL","MCAT math without a calculator",[
"There is no calculator on the MCAT. Round aggressively; answer choices are usually far apart. Work in scientific notation.",
"Logs: log(10^x) = x; log(ab) = log a + log b; log 2 ≈ 0.3, log 3 ≈ 0.48, log 5 ≈ 0.7; ln x ≈ 2.3 × log x.",
"Exponents: 10^a × 10^b = 10^(a+b); 10^a / 10^b = 10^(a−b); √(10^−6) = 10^−3.",
"Proportionality: if y ∝ x², tripling x makes y 9×. Many physics questions are 'what happens if…' ratio questions with no real calculation.",
"Carry units through every calculation; answer choices with the wrong units are out.",
"Trig values: sin 30° = 0.5, sin 45° ≈ 0.71, sin 60° ≈ 0.87, sin 90° = 1. Cosine runs in reverse (cos 60° = 0.5)."
],[
["log(2 × 10⁻⁵) ≈ ?","≈ −4.7 (0.3 − 5)."],
["F ∝ 1/r². If r triples, F changes by?","1/9."],
["sin 60° ≈ ?","≈ 0.87 (√3/2)."]]);

L("skl-stats","SKL","Research methods and statistics",[
"Mean, median, mode. Right (positive) skew: mean > median. Left skew: mean < median. Outliers pull the mean.",
"Normal curve: 68% of data within ±1 SD, 95% within ±2 SD, 99.7% within ±3 SD.",
"Hypothesis testing: the null hypothesis says there is no effect. p < 0.05 means you reject the null (statistically significant). Type I error = false positive (α). Type II error = false negative (β). Power = 1 − β, which rises with sample size.",
"Correlation (r from −1 to +1) does not show causation. If a 95% confidence interval for a difference includes 0 (or for a ratio includes 1), the result is not significant.",
"Validity = measuring the right thing (internal vs external validity). Reliability = consistency of the measurement.",
"Most MCAT stats questions are about reading figures: axes, units, error bars, trends. Practice reading every figure before the questions."
],[
["Type I error?","Rejecting a true null hypothesis (a false positive)."],
["Right-skewed distribution: mean vs median?","Mean > median."],
["How do you increase statistical power?","Larger sample size (also larger effect size or higher α)."]]);

L("skl-design","SKL","Experimental design, bias and ethics",[
"Independent variable (manipulated) → dependent variable (measured). Use a control group and watch for confounding variables.",
"Random assignment protects internal validity (groups are comparable). Random sampling protects external validity (results generalize).",
"Study types: experimental (can show causation); observational: cohort (exposure → follow for outcome), case-control (start with the outcome, look back), cross-sectional (one point in time).",
"Biases: selection, detection, observer, recall, attrition, Hawthorne effect (people change when watched), placebo effect. Blinding reduces bias.",
"Hill's criteria for causation: temporality (required), strength, dose–response, consistency, plausibility, and others.",
"Ethics: respect for persons (informed consent), beneficence, non-maleficence, justice. An IRB approves studies; deception requires debriefing."
],[
["Random assignment vs random sampling?","Assignment → internal validity (comparable groups). Sampling → external validity (generalizability)."],
["Which Hill criterion is required for causation?","Temporality: the cause must come before the effect."],
["Hawthorne effect?","People change their behavior because they know they're being observed."]]);

L("skl-fl","SKL","How to take and review a full-length",[
"Take every full-length like the real test: same start time as your exam (usually around 8 AM), timed, only the official breaks (10, 30, 10 min), no phone.",
"Review takes about as long as the test. For EVERY question (right, wrong, or guessed): why is the right answer right, why is each wrong answer wrong, what will you do differently?",
"Classify every miss: content gap, misread/careless, reasoning error, or timing. Log it in the Error Log (Scores tab).",
"Content gaps → redo that lesson and its cards. Misreads → slow down on question stems. Reasoning → redo the passage untimed. Timing → more timed passage sets.",
"Don't react to one score. Look at the trend across 3+ exams and at section patterns.",
"AAMC exams are the closest to the real test. Their explanations are the most valuable material you own."
],[
["How long should a full-length review take?","About as long as the test itself, spread over 1–2 days."],
["Four categories of missed questions?","Content gap, misread/careless, reasoning error, timing."],
["Official MCAT break lengths?","10 min, 30 min, 10 min (all optional)."]]);

// ---------- Biochemistry ----------
L("bc-aa","BC","Amino acids",[
"20 standard amino acids share an α-carbon with an amine, a carboxyl, an H, and an R group. All are L. All L amino acids are S except cysteine (R); glycine is achiral.",
"Nonpolar: Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp. Polar uncharged: Ser, Thr, Asn, Gln, Cys, Tyr. Acidic (−): Asp, Glu. Basic (+): Lys, Arg, His. Aromatic: Phe, Tyr, Trp.",
"pKa values: α-COOH ≈ 2, α-NH3+ ≈ 9–10. Side chains: Asp/Glu ≈ 4, His ≈ 6, Cys ≈ 8, Tyr ≈ 10, Lys ≈ 10.5, Arg ≈ 12.5.",
"pH below a group's pKa → protonated. pH above pKa → deprotonated. At pH 7.4, Asp/Glu are −, Lys/Arg are +, His is mostly neutral.",
"Isoelectric point (pI) = pH where net charge is 0. Neutral amino acids: average the two pKas (≈ 6). Acidic: average the two acidic pKas. Basic: average the two basic pKas.",
"Peptide bond: formed by condensation (loses water), broken by hydrolysis. Planar and rigid because of resonance (partial double-bond character). Two Cys oxidize to a disulfide bond (cystine).",
"Learn all 20 by structure plus 1- and 3-letter codes. Tricky ones: F = Phe, W = Trp, Y = Tyr, K = Lys, R = Arg, D = Asp, E = Glu, N = Asn, Q = Gln."
],[
["pI of a neutral amino acid with pKas 2.3 and 9.6?","(2.3 + 9.6) / 2 ≈ 5.95."],
["Which amino acids are basic?","Lys (K), Arg (R), His (H)."],
["Which L-amino acid has R configuration?","Cysteine (its CH2SH group outranks COOH in CIP priority)."],
["One-letter codes for Trp, Tyr, Phe?","W, Y, F."]]);

L("bc-protein","BC","Protein structure and function",[
"Primary = amino acid sequence (peptide bonds). Secondary = α-helix and β-sheet (backbone H-bonds). Tertiary = 3D fold from R-group interactions (hydrophobic effect, H-bonds, salt bridges, disulfides). Quaternary = multiple subunits.",
"Proline breaks α-helices (rigid ring, no backbone N–H). Glycine is flexible and common in turns.",
"Folding is driven mostly by the hydrophobic effect: burying nonpolar side chains increases the entropy of surrounding water.",
"Denaturation (heat, extreme pH, urea, detergents) destroys 2°, 3° and 4° structure but leaves primary structure intact.",
"Hemoglobin: 4 subunits, cooperative binding (sigmoidal curve). Right shift (O2 released) with ↑CO2, ↑H+ (Bohr effect), ↑2,3-BPG, ↑temperature. Myoglobin: 1 subunit, hyperbolic curve, higher affinity.",
"Structural proteins: collagen (triple helix, needs vitamin C), keratin, elastin, actin, tubulin. Motor proteins: myosin, kinesin (toward + end), dynein (toward − end)."
],[
["What does denaturation leave intact?","Primary structure (the peptide bonds)."],
["What shifts the hemoglobin–O2 curve right?","↑CO2, ↑H+ (lower pH), ↑2,3-BPG, ↑temperature."],
["Which amino acid disrupts α-helices?","Proline."]]);

L("bc-enz","BC","Enzymes and Michaelis–Menten kinetics",[
"Enzymes lower activation energy (Ea) by stabilizing the transition state. They do NOT change ΔG, Keq, or the direction a reaction favors.",
"Michaelis–Menten: v = Vmax[S] / (Km + [S]). Km = [S] at ½Vmax. Low Km = high affinity.",
"kcat (turnover number) = Vmax / [E]total. Catalytic efficiency = kcat / Km.",
"Lineweaver–Burk (1/v vs 1/[S]): y-intercept = 1/Vmax, x-intercept = −1/Km, slope = Km/Vmax.",
"Cooperative enzymes (and hemoglobin) give sigmoidal curves. Hill coefficient > 1 = positive cooperativity.",
"Cofactors are inorganic (metal ions); coenzymes are organic, often from vitamins: NAD+ (niacin, B3), FAD (riboflavin, B2), CoA (pantothenate, B5). Apoenzyme + cofactor = holoenzyme.",
"Enzyme classes (LI'L HOT): Ligase, Isomerase, Lyase, Hydrolase, Oxidoreductase, Transferase."
],[
["What is Km?","The [S] at half Vmax. Lower Km = higher affinity."],
["Lineweaver–Burk intercepts?","y-intercept = 1/Vmax; x-intercept = −1/Km."],
["Do enzymes change ΔG or Keq?","No. They only lower Ea, so equilibrium is reached faster."]]);

L("bc-enzreg","BC","Enzyme inhibition and regulation",[
"Competitive: binds the active site. Km ↑, Vmax unchanged; overcome with more substrate. Lineweaver–Burk lines cross on the y-axis.",
"Noncompetitive: binds an allosteric site on E and ES equally. Vmax ↓, Km unchanged. Lines cross on the x-axis.",
"Uncompetitive: binds only the ES complex. Vmax and Km both ↓. Lines are parallel.",
"Mixed: binds E and ES with different affinities. Vmax ↓; Km ↑ if it prefers E, ↓ if it prefers ES.",
"Irreversible inhibitors covalently modify the enzyme (aspirin acetylates COX).",
"Regulation: allosteric effectors, feedback inhibition (end product blocks an early committed step), phosphorylation, zymogens (inactive precursors such as trypsinogen and pepsinogen), and changing how much enzyme is made."
],[
["Competitive inhibitor: effect on Km and Vmax?","Km ↑, Vmax unchanged."],
["Uncompetitive inhibitor: effect?","Km and Vmax both ↓; parallel Lineweaver–Burk lines."],
["What is a zymogen?","An inactive enzyme precursor activated by cleavage (trypsinogen → trypsin)."]]);

L("bc-carb","BC","Carbohydrates",[
"Aldoses have an aldehyde; ketoses a ketone. Glucose = aldohexose, fructose = ketohexose, ribose = aldopentose.",
"D/L is set by the chiral carbon farthest from the carbonyl: OH on the right in a Fischer projection = D. Most natural sugars are D.",
"Ring closure makes a hemiacetal/hemiketal and a new chiral anomeric carbon (C1 in glucose). α = anomeric OH trans to CH2OH (down in a Haworth); β = up. Mutarotation interconverts them.",
"Epimers differ at one chiral carbon: glucose/galactose at C4, glucose/mannose at C2. Anomers are epimers at the anomeric carbon.",
"Disaccharides: sucrose = glucose α1→β2 fructose (non-reducing); lactose = galactose β1→4 glucose; maltose = glucose α1→4 glucose.",
"Polysaccharides: starch (amylose α1→4; amylopectin adds α1→6 branches), glycogen (α1→4, more α1→6 branches), cellulose (β1→4; humans can't digest it).",
"Reducing sugars have a free anomeric carbon and test positive with Tollens' and Benedict's reagents."
],[
["Glucose and galactose are epimers at which carbon?","C4."],
["Why is sucrose non-reducing?","Both anomeric carbons are tied up in the glycosidic bond."],
["Cellulose vs glycogen linkages?","Cellulose β1→4; glycogen α1→4 with α1→6 branches."]]);

L("bc-glyc","BC","Glycolysis, gluconeogenesis, glycogen and the PPP",[
"Glycolysis (cytoplasm): glucose → 2 pyruvate, net 2 ATP + 2 NADH. Irreversible steps: hexokinase/glucokinase, PFK-1, pyruvate kinase.",
"PFK-1 is rate-limiting: activated by AMP and fructose-2,6-bisphosphate; inhibited by ATP and citrate. Insulin raises F2,6BP; glucagon lowers it.",
"Without O2, lactate dehydrogenase turns pyruvate into lactate to regenerate NAD+ so glycolysis can continue.",
"Gluconeogenesis (mainly liver) bypasses the irreversible steps: pyruvate carboxylase (mitochondria, needs biotin, activated by acetyl-CoA), PEPCK, fructose-1,6-bisphosphatase (rate-limiting), glucose-6-phosphatase.",
"Glycogen synthase (rate-limiting for synthesis, ↑ by insulin) uses UDP-glucose. Glycogen phosphorylase (rate-limiting for breakdown, ↑ by glucagon/epinephrine) releases glucose-1-phosphate.",
"Pentose phosphate pathway (cytoplasm) makes NADPH (fatty acid synthesis, antioxidant glutathione) and ribose-5-phosphate. Rate-limiting enzyme: glucose-6-phosphate dehydrogenase.",
"Even-chain fatty acids cannot become glucose: acetyl-CoA can't be turned back into pyruvate."
],[
["Rate-limiting enzyme of glycolysis and its activators?","PFK-1; activated by AMP and fructose-2,6-bisphosphate."],
["Two main products of the pentose phosphate pathway?","NADPH and ribose-5-phosphate."],
["Why does anaerobic glycolysis make lactate?","To regenerate NAD+ so glycolysis can keep running."],
["Rate-limiting enzyme of gluconeogenesis?","Fructose-1,6-bisphosphatase."]]);

L("bc-tca","BC","Pyruvate dehydrogenase and the citric acid cycle",[
"PDH complex (mitochondrial matrix): pyruvate → acetyl-CoA + CO2 + NADH. Irreversible. Needs thiamine pyrophosphate (B1), lipoic acid, CoA, FAD, NAD+. Inhibited by acetyl-CoA, NADH, ATP.",
"Each turn of the citric acid cycle: 3 NADH, 1 FADH2, 1 GTP (or ATP), 2 CO2.",
"Order (Can I Keep Selling Sex For Money, Officer?): Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate.",
"Rate-limiting enzyme: isocitrate dehydrogenase (activated by ADP and Ca²⁺; inhibited by ATP and NADH).",
"Succinate dehydrogenase is both a cycle enzyme and Complex II of the electron transport chain (makes FADH2).",
"Per glucose (2 turns): 6 NADH, 2 FADH2, 2 GTP, 4 CO2 from the cycle itself."
],[
["Products of one turn of the citric acid cycle?","3 NADH, 1 FADH2, 1 GTP, 2 CO2."],
["Rate-limiting enzyme of the citric acid cycle?","Isocitrate dehydrogenase."],
["Which cycle enzyme is also in the ETC?","Succinate dehydrogenase (Complex II)."]]);

L("bc-etc","BC","Electron transport chain and oxidative phosphorylation",[
"Location: inner mitochondrial membrane. NADH donates to Complex I; FADH2 enters at Complex II. Electrons go to CoQ → Complex III → cytochrome c → Complex IV → O2 (final acceptor) → H2O.",
"Complexes I, III and IV pump H+ into the intermembrane space. Complex II does not.",
"The proton-motive force drives H+ back through ATP synthase (F0 channel, F1 makes ATP). This is chemiosmotic coupling.",
"Yield: about 2.5 ATP per NADH and 1.5 per FADH2; about 30–32 ATP per glucose.",
"Uncouplers (2,4-DNP; thermogenin/UCP1 in brown fat) let H+ leak back: O2 use ↑, ATP ↓, heat ↑. Cyanide and CO block Complex IV: O2 use ↓ and ATP ↓.",
"Cytosolic NADH enters through shuttles: glycerol-3-phosphate (becomes FADH2, ~1.5 ATP) or malate–aspartate (stays NADH, ~2.5 ATP)."
],[
["Final electron acceptor of the ETC?","O2, reduced to H2O at Complex IV."],
["Which complexes pump protons?","I, III and IV (not II)."],
["Effect of an uncoupler on O2 use and ATP?","O2 use ↑, ATP synthesis ↓, heat ↑."]]);

L("bc-lipid","BC","Lipids and fatty acid metabolism",[
"Lipid types: fatty acids, triacylglycerols (storage), phospholipids and sphingolipids (membranes), steroids (cholesterol → steroid hormones, bile acids), terpenes (vitamin A), eicosanoids (prostaglandins from arachidonic acid). Fat-soluble vitamins: A, D, E, K.",
"Fatty acid synthesis (cytoplasm, liver): acetyl-CoA carboxylase (rate-limiting, needs biotin, activated by insulin and citrate) makes malonyl-CoA. Fatty acid synthase uses NADPH and makes palmitate (16:0).",
"β-oxidation (mitochondria): acyl groups enter by the carnitine shuttle. Carnitine acyltransferase I is rate-limiting and inhibited by malonyl-CoA. Each round removes 2 carbons and makes 1 FADH2, 1 NADH, 1 acetyl-CoA.",
"Ketone bodies (acetoacetate, β-hydroxybutyrate) are made in liver mitochondria during fasting, starvation or untreated type 1 diabetes. Brain and muscle use them; the liver cannot.",
"Lipoproteins: chylomicrons (dietary fat from the gut), VLDL (liver triglycerides), LDL (delivers cholesterol), HDL (reverse cholesterol transport).",
"Cholesterol synthesis is limited by HMG-CoA reductase, which statins inhibit."
],[
["Rate-limiting enzyme of fatty acid synthesis?","Acetyl-CoA carboxylase."],
["Why don't fatty acid synthesis and β-oxidation run at the same time?","Malonyl-CoA inhibits carnitine acyltransferase I."],
["Rate-limiting enzyme of cholesterol synthesis?","HMG-CoA reductase (the statin target)."]]);

L("bc-integ","BC","Metabolic integration and amino acid metabolism",[
"Fed state (insulin ↑): glycolysis, glycogen synthesis, fatty acid and protein synthesis. GLUT4 moves to the membrane in muscle and fat.",
"Fasting (glucagon ↑): glycogen breakdown first (about a day), then gluconeogenesis and fat breakdown. In starvation the brain shifts to ketones, sparing protein.",
"Fuel users: RBCs use only glucose (no mitochondria); the brain uses glucose plus ketones in starvation (not fatty acids); the liver makes ketones but can't use them.",
"Amino acid breakdown: transamination moves the amino group to α-ketoglutarate (→ glutamate); oxidative deamination releases NH4+; the urea cycle in the liver makes urea.",
"Glucogenic amino acids feed pyruvate or cycle intermediates and can become glucose. Purely ketogenic: leucine and lysine.",
"Respiratory quotient (CO2 made / O2 used): carbohydrate ≈ 1.0, protein ≈ 0.8, fat ≈ 0.7.",
"Hormones: cortisol (↑gluconeogenesis, protein breakdown), epinephrine (↑glycogen breakdown and lipolysis), thyroid hormone (↑basal metabolic rate)."
],[
["Which amino acids are purely ketogenic?","Leucine and lysine."],
["Fuel for RBCs vs brain?","RBCs: glucose only. Brain: glucose, plus ketones during starvation."],
["Where is urea made?","The liver (urea cycle, partly in mitochondria, partly in cytoplasm)."]]);

L("bc-memb","BC","Membranes and transport",[
"Fluid mosaic model: phospholipid bilayer with cholesterol (buffers fluidity), integral and peripheral proteins, and glycolipids. Unsaturated (kinked) fatty acids ↑ fluidity.",
"Passive transport needs no ATP and runs down the gradient: simple diffusion (small nonpolar), facilitated diffusion (channels, carriers), osmosis.",
"Active transport: primary uses ATP directly (Na+/K+ ATPase: 3 Na+ out, 2 K+ in). Secondary uses another ion's gradient (symport/antiport, e.g., the Na+-glucose cotransporter).",
"Osmotic pressure Π = iMRT. Water moves toward higher solute concentration. Cell in hypotonic solution swells; in hypertonic, shrinks.",
"Resting membrane potential ≈ −70 mV, mostly from K+ leak. Nernst equation for one ion; Goldman equation for several.",
"Endocytosis (phagocytosis, pinocytosis, receptor-mediated with clathrin) and exocytosis.",
"Junctions: tight (seal, block paracellular flow), desmosomes (anchor cells; intermediate filaments), gap junctions (channels between cytoplasms)."
],[
["Na+/K+ ATPase stoichiometry?","3 Na+ out, 2 K+ in per ATP."],
["Secondary active transport?","Using an existing ion gradient (often Na+) to move another solute against its gradient."],
["Osmotic pressure formula?","Π = iMRT."]]);

L("bc-dna","BC","Nucleic acids, DNA replication and repair",[
"Nucleotide = sugar + phosphate + base. Purines (2 rings): A, G. Pyrimidines (1 ring): C, T, U. A=T has 2 H-bonds; G≡C has 3, so more GC → higher melting temperature.",
"DNA strands are antiparallel and written 5'→3'. Chargaff: in double-stranded DNA, %A = %T and %G = %C.",
"Replication is semiconservative. Helicase unwinds; single-strand binding proteins stabilize; topoisomerase relieves supercoiling; primase lays an RNA primer; DNA polymerase builds 5'→3' (pol III in prokaryotes; δ and ε in eukaryotes); pol I removes primers; ligase seals.",
"Leading strand is continuous. Lagging strand is made in Okazaki fragments.",
"Telomeres (TTAGGG repeats) shorten with each division; telomerase extends them in stem cells and many cancers.",
"Repair: proofreading (3'→5' exonuclease), mismatch repair (MSH2/MLH1), nucleotide excision (bulky lesions like UV thymine dimers; defective in xeroderma pigmentosum), base excision (single damaged bases), and double-strand break repair (NHEJ, homologous recombination).",
"Oncogenes: gain-of-function mutations in proto-oncogenes (one hit). Tumor suppressors (p53, Rb): loss of function in both copies (two hits)."
],[
["Which base pair has 3 hydrogen bonds?","G–C."],
["Which repair pathway fixes thymine dimers?","Nucleotide excision repair."],
["What does DNA ligase do?","Seals nicks between Okazaki fragments by forming phosphodiester bonds."]]);

L("bc-txn","BC","Transcription and RNA processing",[
"RNA polymerase reads the template (antisense) strand 3'→5' and builds RNA 5'→3'. The RNA matches the coding (sense) strand, with U instead of T. No primer needed.",
"Eukaryotic RNA polymerases: I (rRNA, in the nucleolus), II (mRNA and snRNA; TATA box ~25 bp upstream), III (tRNA, 5S rRNA).",
"Promoters plus transcription factors start transcription; enhancers can act from far away.",
"mRNA processing in the nucleus: 5' cap (7-methylguanosine), 3' poly-A tail, and splicing by the spliceosome (snRNPs) to remove introns and join exons.",
"Alternative splicing lets one gene make several proteins.",
"Prokaryotes: no nucleus, so transcription and translation happen together. No splicing; mRNA is often polycistronic."
],[
["What does RNA polymerase II make?","mRNA (and most snRNA)."],
["Three steps of eukaryotic mRNA processing?","5' cap, 3' poly-A tail, splicing out introns."],
["In which direction is the template strand read?","3'→5' (RNA is built 5'→3')."]]);

L("bc-tln","BC","Translation and the genetic code",[
"Codons are 3 nucleotides: 64 codons for 20 amino acids, so the code is degenerate (wobble at the third base). Start: AUG (Met). Stops: UAA, UAG, UGA.",
"tRNA anticodons pair antiparallel with codons. Aminoacyl-tRNA synthetases load the correct amino acid using ATP.",
"Ribosomes: prokaryotic 70S (30S + 50S); eukaryotic 80S (40S + 60S). Sites: A (aminoacyl), P (peptidyl), E (exit).",
"Initiation (Shine–Dalgarno in prokaryotes; scanning from the 5' cap in eukaryotes), elongation (peptidyl transferase, an rRNA ribozyme, makes the peptide bond), termination (release factor at a stop codon).",
"Mutations: silent (same amino acid), missense (different amino acid), nonsense (premature stop), frameshift (insertion/deletion not a multiple of 3).",
"Post-translational changes: phosphorylation, glycosylation, ubiquitination (→ proteasome). Signal sequences send secreted and membrane proteins into the ER."
],[
["The three stop codons?","UAA, UAG, UGA."],
["Prokaryotic vs eukaryotic ribosome sizes?","70S (30S + 50S) vs 80S (40S + 60S)."],
["What forms the peptide bond during translation?","Peptidyl transferase activity of rRNA in the large subunit."]]);

L("bc-genereg","BC","Gene regulation",[
"lac operon (inducible): on when lactose is present AND glucose is low. Allolactose removes the repressor; low glucose → high cAMP → CAP binds and boosts transcription.",
"trp operon (repressible): high tryptophan binds the repressor, which then blocks the operator and turns the genes off.",
"Eukaryotic chromatin: heterochromatin is condensed and silent; euchromatin is open and active. Histone acetylation opens chromatin (↑transcription). DNA methylation at CpG islands silences genes.",
"Transcription factors have a DNA-binding domain (zinc finger, helix-turn-helix) and an activation domain.",
"After transcription: microRNA and siRNA (RNA interference) block or degrade mRNA; mRNA stability and alternative splicing also control output.",
"Epigenetic marks can pass to daughter cells without changing the DNA sequence."
],[
["When is the lac operon most active?","Lactose present AND glucose absent (repressor off, CAP–cAMP bound)."],
["Effect of histone acetylation?","Loosens chromatin and increases transcription."],
["Effect of DNA methylation?","Usually silences genes."]]);

L("bc-biotech","BC","Biotechnology",[
"PCR cycle: denature (~95°C), anneal primers (~55°C), extend (~72°C) with heat-stable Taq polymerase. Copies grow exponentially.",
"Gel electrophoresis: DNA is negative, so it runs toward the positive anode; smaller fragments run farther.",
"Blots (SNoW DRoP): Southern = DNA, Northern = RNA, Western = protein (antibody probe).",
"Cloning: restriction enzymes cut palindromic sites; ligate the insert into a plasmid with an antibiotic-resistance gene; transform bacteria; select on antibiotic.",
"A cDNA library is made from mRNA by reverse transcriptase: no introns, only expressed genes. A genomic library includes introns and noncoding DNA.",
"Also know: ELISA (detects antibodies/antigens), Sanger sequencing (dideoxy chain termination), CRISPR-Cas9 (guide RNA directs a cut), qPCR (quantifies DNA/RNA), knockout and transgenic mice."
],[
["Southern, Northern, Western blots detect?","DNA, RNA, protein."],
["Why use cDNA to express a human gene in bacteria?","cDNA has no introns, and bacteria can't splice."],
["Which way does DNA run in a gel?","Toward the positive anode; smaller pieces go farther."]]);

L("bc-lab","BC","Protein lab techniques",[
"Workflow: homogenize → centrifuge (larger/denser parts pellet first) → purify.",
"SDS-PAGE: SDS denatures proteins and coats them with negative charge, so they separate by mass only. Native PAGE separates by size, shape and charge.",
"Isoelectric focusing: in a pH gradient, a protein stops where pH = its pI.",
"Chromatography: size-exclusion (small molecules enter the bead pores and elute LAST; large elute first), ion-exchange (cation-exchange beads are negative and bind positive proteins), affinity (a ligand or antibody grabs the target).",
"Measuring protein: Bradford assay (Coomassie dye color shift) or UV absorbance at 280 nm (aromatic residues).",
"Structure: X-ray crystallography (most structures), NMR (small proteins in solution). Sequence: Edman degradation (from the N-terminus) or mass spectrometry."
],[
["Which proteins come out first in size-exclusion chromatography?","The largest (they skip the pores)."],
["What does SDS do in SDS-PAGE?","Denatures proteins and gives uniform negative charge, so separation is by mass."],
["Where does a protein stop in isoelectric focusing?","At the pH equal to its pI."]]);

// ---------- General Chemistry ----------
L("gc-atom","GC","Atomic structure and quantum numbers",[
"Protons (+1, ~1 amu), neutrons (0, ~1 amu), electrons (−1, ~0 amu). Atomic number Z = protons; mass number A = protons + neutrons. Isotopes differ in neutrons.",
"Quantum numbers: n (shell, energy/size), l (subshell 0 to n−1: s, p, d, f), ml (orientation, −l to +l), ms (spin ±½).",
"Max electrons per shell = 2n². Orbitals per subshell: s 1, p 3, d 5, f 7.",
"Aufbau (fill lowest energy first), Hund's rule (fill degenerate orbitals singly with parallel spins first), Pauli exclusion (no two electrons share all 4 quantum numbers).",
"Exceptions: Cr = [Ar] 4s¹ 3d⁵ and Cu = [Ar] 4s¹ 3d¹⁰ (half-filled and filled d are stable). Transition metals lose 4s electrons before 3d.",
"Bohr model: E = −Rh/n². Absorbing a photon moves an electron up; emission releases a photon with E = hf. Paramagnetic = unpaired electrons; diamagnetic = all paired."
],[
["What does the l quantum number describe?","Subshell shape (0 = s, 1 = p, 2 = d, 3 = f); ranges 0 to n−1."],
["Electron configuration of Cr?","[Ar] 4s¹ 3d⁵."],
["Hund's rule?","Electrons fill degenerate orbitals singly, with parallel spins, before pairing."]]);

L("gc-period","GC","Periodic trends",[
"Atomic radius ↑ down a group and ↑ to the left (more protons pull electrons in as you go right).",
"Ionization energy, electron affinity and electronegativity ↑ up and to the right, the opposite of radius.",
"Electronegativity: F > O > N ≈ Cl > Br > I ≈ S ≈ C > H. Fluorine is the highest.",
"Cations are smaller than their neutral atoms; anions are larger.",
"Families: alkali metals (group 1, +1, very reactive), alkaline earth metals (group 2, +2), halogens (group 17, −1, very electronegative), noble gases (group 18, inert). Transition metals form colored ions with several possible charges.",
"Effective nuclear charge (Zeff) increases across a period and explains most of these trends."
],[
["How does atomic radius change across a period?","It decreases (Zeff increases)."],
["Most electronegative element?","Fluorine."],
["Is Na+ larger or smaller than Na?","Smaller (it lost its 3s shell)."]]);

L("gc-bond","GC","Bonding, molecular geometry and IMFs",[
"Ionic: electron transfer (ΔEN > ~1.7). Covalent: sharing; polar when ΔEN is about 0.5–1.7. Coordinate covalent: one atom donates both electrons (Lewis base → Lewis acid).",
"Formal charge = valence electrons − nonbonding electrons − bonds. The best Lewis structure minimizes formal charges and puts negative charge on the more electronegative atom.",
"VSEPR: 2 domains linear (180°), 3 trigonal planar (120°), 4 tetrahedral (109.5°; NH3 trigonal pyramidal ~107°, H2O bent ~104.5°), 5 trigonal bipyramidal, 6 octahedral.",
"Hybridization: sp (2 domains), sp² (3), sp³ (4). σ bonds are head-on overlap; π bonds are side-by-side p overlap. A double bond = 1 σ + 1 π.",
"IMFs, strongest to weakest: ion–dipole > hydrogen bonding (H on N, O, F) > dipole–dipole > London dispersion. Stronger IMFs → higher boiling point, lower vapor pressure.",
"A polar molecule needs polar bonds AND an asymmetric shape. CO2 has polar bonds but is nonpolar."
],[
["Geometry and bond angle of water?","Bent, about 104.5° (4 domains, 2 lone pairs)."],
["Hybridization of a carbon in a triple bond?","sp."],
["Order of IMF strength?","Ion–dipole > H-bonding > dipole–dipole > London dispersion."]]);

L("gc-stoich","GC","Stoichiometry and reaction types",[
"1 mole = 6.02 × 10²³ particles. Moles = mass / molar mass. At STP (0°C, 1 atm), 1 mol of ideal gas = 22.4 L.",
"Limiting reagent: divide moles of each reactant by its coefficient; the smallest runs out first. Percent yield = actual / theoretical × 100.",
"Empirical formula = simplest whole-number ratio; molecular formula is a multiple of it. Percent composition = mass of element / molar mass × 100.",
"Reaction types: combination, decomposition, combustion (fuel + O2 → CO2 + H2O), single and double displacement, neutralization.",
"Normality = molarity × number of H+ (or OH−) per formula unit. 1 M H2SO4 = 2 N.",
"Oxidation numbers: free element = 0; O is usually −2 (−1 in peroxides); H is +1 (−1 with metals); they sum to the overall charge."
],[
["Volume of 1 mol of ideal gas at STP?","22.4 L."],
["Normality of 0.5 M H3PO4 (fully titrated)?","1.5 N."],
["How do you find the limiting reagent?","Divide moles of each reactant by its coefficient; the smallest is limiting."]]);

L("gc-thermo","GC","Thermochemistry",[
"ΔG = ΔH − TΔS. ΔG < 0 is spontaneous. −ΔH and +ΔS: always spontaneous. +ΔH and −ΔS: never. Mixed signs: depends on temperature.",
"ΔG° = −RT ln K, so K > 1 ↔ ΔG° < 0. Away from standard conditions: ΔG = ΔG° + RT ln Q.",
"State functions (path-independent): P, V, T, H, S, G, U. Work and heat are NOT state functions.",
"Hess's law: add ΔH of the steps. ΔH°rxn = ΣΔHf(products) − ΣΔHf(reactants). From bond enthalpies: ΔH = bonds broken − bonds formed.",
"Standard state: 25°C (298 K), 1 atm, 1 M. ΔHf of an element in its standard state is 0.",
"Heat: q = mcΔT without a phase change; q = mL during a phase change (temperature constant). Water: c = 1 cal/g·°C = 4.18 J/g·K.",
"Spontaneous does not mean fast. Thermodynamics says whether; kinetics says how fast."
],[
["When is a reaction with +ΔH and +ΔS spontaneous?","At high temperature, when TΔS > ΔH."],
["Relationship between ΔG° and K?","ΔG° = −RT ln K."],
["ΔH from bond enthalpies?","ΔH = Σ bonds broken − Σ bonds formed."]]);

L("gc-kin","GC","Chemical kinetics",[
"Rate = k[A]^x[B]^y. Orders come from experiments (initial-rate tables), NOT from coefficients, unless the step is elementary.",
"Reading rate tables: double [A] and the rate doubles → first order; quadruples → second order; no change → zero order.",
"Units of k: zero order M/s; first order s⁻¹; second order M⁻¹s⁻¹.",
"Arrhenius: k = A·e^(−Ea/RT). Higher temperature or lower Ea → larger k. Catalysts lower Ea equally for the forward and reverse reactions.",
"The slowest step is rate-determining. Intermediates are made and then used up; catalysts are used and then regenerated.",
"First-order half-life is constant: t½ = 0.693 / k (radioactive decay, for example)."
],[
["[A] doubles and the rate quadruples. Order in A?","Second order."],
["Units of k for a first-order reaction?","s⁻¹."],
["What does a catalyst change?","Lowers Ea in both directions; does not change ΔG or K."]]);

L("gc-eq","GC","Equilibrium and Le Châtelier",[
"Keq = [products]^coefficients / [reactants]^coefficients. Leave out pure solids and liquids. Only temperature changes K.",
"Compare Q to K: Q < K → reaction goes forward; Q > K → reverse; Q = K → at equilibrium.",
"Le Châtelier: add reactant or remove product → shifts right. Increase pressure by shrinking volume → shifts toward fewer moles of gas. Adding an inert gas at constant volume → no shift.",
"Treat heat as a reactant (endothermic) or product (exothermic). Heating an exothermic reaction shifts it left and lowers K.",
"K > 1 favors products. K for the reverse reaction = 1/K.",
"Kinetic vs thermodynamic control: low temperature/short time favors the kinetic product (lower Ea); high temperature/long time favors the more stable thermodynamic product."
],[
["The only factor that changes K?","Temperature."],
["If Q > K, which way does the reaction go?","Reverse, toward reactants."],
["Exothermic reaction is heated: shift and K?","Shifts left; K decreases."]]);

L("gc-acid","GC","Acids and bases",[
"Definitions: Arrhenius (H+/OH− in water), Brønsted–Lowry (proton donor/acceptor), Lewis (electron-pair acceptor/donor).",
"Kw = [H+][OH−] = 10⁻¹⁴ at 25°C. pH + pOH = 14. pH = −log[H+].",
"Strong acids: HCl, HBr, HI, HNO3, HClO4, H2SO4 (first proton). Strong bases: group 1 hydroxides and Ca, Sr, Ba hydroxides.",
"Weak acid: Ka = [H+][A−]/[HA]. For a conjugate pair, Ka × Kb = Kw. Stronger acid → weaker conjugate base.",
"Shortcuts: for a weak acid, [H+] ≈ √(Ka × C). Log trick: −log(n × 10⁻ᵐ) ≈ m − 0.n, so [H+] = 3 × 10⁻⁵ gives pH ≈ 4.5 (actual 4.52).",
"Amphoteric species (water, HCO3−, amino acids) act as acid or base. Salts: strong acid + weak base → acidic salt (NH4Cl); weak acid + strong base → basic salt (sodium acetate)."
],[
["pH of 0.01 M HCl?","2."],
["Ka × Kb equals?","Kw = 1 × 10⁻¹⁴ at 25°C."],
["Lewis acid?","An electron-pair acceptor."],
["Approximate pH when [H+] = 2 × 10⁻⁴ M?","≈ 3.7 (4 − 0.3)."]]);

L("gc-buffer","GC","Titrations and buffers",[
"Henderson–Hasselbalch: pH = pKa + log([A−]/[HA]). When [A−] = [HA], pH = pKa (the half-equivalence point).",
"Buffers resist pH change and work best within pKa ± 1. Blood buffer: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3− (pH 7.4).",
"Equivalence point pH: strong acid + strong base = 7; weak acid + strong base > 7; weak base + strong acid < 7.",
"Polyprotic acids have one equivalence point per acidic proton.",
"Choose an indicator whose pKa is near the equivalence pH; it changes color over about pKa ± 1.",
"At equivalence, equivalents of acid = equivalents of base: N1V1 = N2V2."
],[
["pH at the half-equivalence point of a weak acid titration?","pH = pKa."],
["Equivalence pH for a weak acid titrated with a strong base?","Above 7 (the conjugate base is basic)."],
["Henderson–Hasselbalch equation?","pH = pKa + log([A−]/[HA])."]]);

L("gc-sol","GC","Solutions and solubility",[
"Concentration units: molarity (mol/L of solution), molality (mol/kg of solvent), mole fraction, ppm.",
"Ksp is the solubility product. For AB2 → A²⁺ + 2B⁻: Ksp = [A][B]² = 4s³. If Q > Ksp, a precipitate forms.",
"Common ion effect: adding an ion that's already in the equilibrium lowers solubility.",
"Colligative properties depend on the number of particles (van 't Hoff factor i): boiling point elevation ΔTb = iKbm; freezing point depression ΔTf = iKfm; vapor pressure lowering (Raoult: P = X·P°); osmotic pressure Π = iMRT.",
"Solubility rules: all group 1 and NH4+ salts and all nitrates are soluble. Gas solubility ↑ with pressure (Henry's law) and ↓ with temperature.",
"Like dissolves like. Dissolving can be endothermic or exothermic; entropy usually increases."
],[
["Ksp of PbCl2 in terms of molar solubility s?","Ksp = 4s³."],
["Effect of adding NaCl on AgCl solubility?","Decreases it (common ion effect)."],
["Lowest freezing point: 1 m glucose, 1 m NaCl, or 1 m CaCl2?","1 m CaCl2 (i = 3)."]]);

L("gc-electro","GC","Electrochemistry",[
"OIL RIG: oxidation is loss of electrons, reduction is gain. AN OX, RED CAT: oxidation at the anode, reduction at the cathode, in every type of cell.",
"Galvanic (voltaic) cell: spontaneous, E°cell > 0, ΔG < 0. Anode is −, cathode is +. Electrons flow anode → cathode.",
"Electrolytic cell: nonspontaneous, needs outside power, E°cell < 0. Anode is +, cathode is −.",
"E°cell = E°cathode − E°anode (both as reduction potentials). Don't multiply E° by coefficients.",
"ΔG° = −nFE°cell, with F ≈ 96,500 C per mole of electrons. Nernst at 25°C: E = E° − (0.0592/n) log Q.",
"The salt bridge keeps charge balanced. Concentration cells have identical electrodes; E° = 0, but current flows until concentrations equal.",
"Electroplating: moles of metal = (I × t) / (n × F)."
],[
["Which electrode is negative in a galvanic cell?","The anode."],
["Relationship between ΔG° and E°cell?","ΔG° = −nFE°."],
["Where does reduction occur?","Always at the cathode."]]);

L("gc-gas","GC","Gases",[
"Ideal gas law PV = nRT (R = 0.0821 L·atm/mol·K or 8.314 J/mol·K). Always use kelvin.",
"Boyle: P ∝ 1/V. Charles: V ∝ T. Gay-Lussac: P ∝ T. Avogadro: V ∝ n. Combined: P1V1/T1 = P2V2/T2.",
"Dalton: total pressure = sum of partial pressures. Partial pressure = mole fraction × total pressure.",
"Kinetic molecular theory: average kinetic energy ∝ T, so all gases at the same T have the same average KE. Graham's law: rate1/rate2 = √(M2/M1); lighter gases effuse faster.",
"Real gases deviate at high pressure (molecular volume matters → V higher than ideal) and low temperature (attractions matter → P lower than ideal).",
"Phase diagrams: triple point (all 3 phases coexist), critical point (beyond it, a supercritical fluid). Water's solid–liquid line slopes left because ice is less dense."
],[
["When do real gases deviate most from ideal?","High pressure and low temperature."],
["Graham's law?","Effusion rate ∝ 1/√(molar mass)."],
["Partial pressure of a gas?","Mole fraction × total pressure."]]);

// ---------- Psych / Soc ----------
L("ps-sense","PS","Sensation",[
"Sensation = detecting stimuli; perception = interpreting them. Transduction turns a stimulus into neural signals.",
"Absolute threshold: weakest stimulus detected 50% of the time. Difference threshold = just-noticeable difference (JND). Weber's law: the JND is a constant fraction of the original stimulus.",
"Signal detection theory: hits, misses, false alarms, correct rejections. Response bias (expectations, motivation) shifts detection.",
"Vision: cornea → pupil → lens → retina. Rods: dim light, periphery, no color. Cones: color, detail, concentrated in the fovea. Nasal retina fibers cross at the optic chiasm. Color, form, motion and depth are processed in parallel.",
"Hearing: tympanic membrane → ossicles (malleus, incus, stapes) → oval window → cochlea. Hair cells on the basilar membrane: base = high pitch, apex = low pitch (place theory). Vestibular system: semicircular canals (rotation), utricle and saccule (linear acceleration).",
"Sensory adaptation = less response to a constant stimulus. Smell is the only sense not relayed through the thalamus. Also: taste (5 basic tastes), touch, pain, proprioception (body position), kinesthesia (movement)."
],[
["Weber's law?","The JND is a constant proportion of the original stimulus intensity."],
["Rods vs cones?","Rods: dim light, periphery, no color. Cones: color and sharp detail, in the fovea."],
["Which part of the cochlea detects high frequencies?","The base (near the oval window)."],
["Which sense bypasses the thalamus?","Smell (olfaction)."]]);

L("ps-percept","PS","Perception, attention and consciousness",[
"Bottom-up processing builds from raw sensory input. Top-down processing uses expectations and knowledge.",
"Gestalt principles: proximity, similarity, continuity, closure, Prägnanz (we see the simplest form).",
"Depth cues: binocular (retinal disparity, convergence) and monocular (relative size, interposition, linear perspective, texture gradient, shading, motion parallax). Perceptual constancy keeps size, shape and color stable.",
"Attention: selective attention and the cocktail party effect; inattentional blindness; change blindness. Dividing attention is hard unless a task is automatic.",
"Sleep: stage 1 (theta waves), stage 2 (sleep spindles, K-complexes), stage 3 (delta, slow-wave; sleepwalking), REM (beta-like 'paradoxical' sleep, dreaming, muscle paralysis). Circadian rhythm: suprachiasmatic nucleus and melatonin.",
"Drugs: depressants (alcohol, benzodiazepines, barbiturates; ↑GABA), stimulants (cocaine, amphetamines; ↑dopamine and norepinephrine), opioids, hallucinogens. Reward pathway: mesolimbic dopamine (VTA → nucleus accumbens)."
],[
["Top-down vs bottom-up processing?","Top-down uses expectations and knowledge; bottom-up builds from raw sensory data."],
["Which sleep stage has sleep spindles and K-complexes?","Stage 2 (N2)."],
["Two binocular depth cues?","Retinal disparity and convergence."]]);

L("ps-cog","PS","Cognition, language and intelligence",[
"Piaget: sensorimotor (0–2, object permanence), preoperational (2–7, egocentrism, no conservation), concrete operational (7–11, conservation, logic about concrete things), formal operational (11+, abstract reasoning).",
"Problem solving: algorithms (guaranteed) vs heuristics (shortcuts). Availability heuristic: judging by how easily examples come to mind. Representativeness heuristic: judging by a prototype, ignoring base rates.",
"Biases and barriers: confirmation bias, overconfidence, belief perseverance, framing effects, functional fixedness, mental set.",
"Intelligence: Spearman's g; Gardner's multiple intelligences; fluid intelligence (reasoning, declines with age) vs crystallized intelligence (knowledge, stable or rising).",
"Language theories: nativist (Chomsky's language acquisition device), learning/behaviorist (Skinner, reinforcement), interactionist (biology plus social interaction). Linguistic relativity (Whorf): language shapes thought.",
"Broca's area (frontal lobe): speech production; damage → slow, effortful speech. Wernicke's area (temporal lobe): comprehension; damage → fluent but meaningless speech."
],[
["Which Piaget stage brings conservation?","Concrete operational (7–11)."],
["Availability heuristic?","Judging likelihood by how easily examples come to mind."],
["Broca's vs Wernicke's aphasia?","Broca's: can't produce fluent speech. Wernicke's: fluent but nonsensical speech, poor comprehension."]]);

L("ps-memory","PS","Memory",[
"Encoding → storage → retrieval. Sensory memory (iconic < 1 s, echoic ~3–4 s) → short-term (about 7 ± 2 items, ~20–30 s) → long-term.",
"Working memory (Baddeley): phonological loop, visuospatial sketchpad, episodic buffer, central executive.",
"Long-term memory: explicit/declarative (episodic = personal events; semantic = facts) vs implicit/nondeclarative (procedural skills, priming).",
"Better encoding: deep (semantic) processing, chunking, mnemonics, self-reference effect, and the spacing effect. Spaced practice beats massed practice: the science behind this course.",
"Retrieval: recognition is easier than recall. Serial position effect (primacy and recency). Context-dependent and state-dependent memory.",
"Forgetting: Ebbinghaus forgetting curve, decay, interference (proactive = old blocks new; retroactive = new blocks old). Memory is reconstructive: misinformation effect, source-monitoring errors.",
"Biology: the hippocampus forms new explicit memories; long-term potentiation strengthens synapses. Anterograde amnesia = can't form new memories; retrograde = loses old ones. Korsakoff's syndrome comes from thiamine deficiency."
],[
["Spacing effect?","Material studied in spaced sessions is retained longer than material crammed in one session."],
["Proactive vs retroactive interference?","Proactive: old information disrupts new. Retroactive: new information disrupts old."],
["Episodic vs semantic memory?","Episodic: personal events. Semantic: general facts."]]);

L("ps-learn","PS","Learning and behavior",[
"Habituation: response ↓ to a repeated stimulus. Sensitization: response ↑. Dishabituation: response returns after a change.",
"Classical conditioning (Pavlov): a neutral stimulus paired with an unconditioned stimulus (UCS → UCR) becomes a conditioned stimulus (CS → CR). Know acquisition, extinction, spontaneous recovery, generalization, discrimination.",
"Operant conditioning (Skinner): reinforcement ↑ behavior; punishment ↓ behavior. Positive = add a stimulus; negative = take one away. Negative reinforcement is NOT punishment.",
"Schedules: fixed ratio (high rate), variable ratio (highest rate, most resistant to extinction; gambling), fixed interval (scalloped pattern), variable interval (slow, steady).",
"Escape vs avoidance learning. Shaping rewards successive approximations of a behavior.",
"Observational learning (Bandura's Bobo doll): modeling; mirror neurons. Latent learning (Tolman): learning without reinforcement that shows up later.",
"Biological limits: instinctive drift; preparedness (taste aversion can be learned in one trial)."
],[
["Negative reinforcement?","Removing an unpleasant stimulus to increase a behavior (taking aspirin to remove a headache)."],
["Which reinforcement schedule is most resistant to extinction?","Variable ratio."],
["In Pavlov's experiment, what is the bell after conditioning?","The conditioned stimulus."]]);

L("ps-emotion","PS","Emotion and stress",[
"Emotion has physiological, behavioral and cognitive components. Ekman's universal emotions: happiness, sadness, fear, anger, surprise, disgust.",
"Theories: James–Lange (arousal → emotion), Cannon–Bard (arousal and emotion at the same time, via the thalamus), Schachter–Singer two-factor (arousal + cognitive label → emotion).",
"Limbic system: amygdala (fear, aggression), hypothalamus (autonomic and endocrine control), hippocampus (memory). The prefrontal cortex regulates emotion.",
"Yerkes–Dodson law: performance peaks at moderate arousal; complex tasks need lower arousal.",
"Stress appraisal: primary (is this a threat?) and secondary (can I cope?). Selye's general adaptation syndrome: alarm → resistance → exhaustion.",
"Stress physiology: sympathetic fight-or-flight (epinephrine) and the HPA axis (CRH → ACTH → cortisol). Chronic stress harms immunity, the heart, and mood."
],[
["Schachter–Singer theory?","Emotion = physiological arousal + a cognitive label for that arousal."],
["Yerkes–Dodson law?","Performance is best at moderate arousal."],
["Stages of the general adaptation syndrome?","Alarm, resistance, exhaustion."]]);

L("ps-motiv","PS","Motivation, personality and attitudes",[
"Motivation theories: instinct, arousal (seek optimal arousal), drive reduction (reduce internal states like hunger), incentive, Maslow's hierarchy (physiological → safety → belonging → esteem → self-actualization), self-determination theory (autonomy, competence, relatedness).",
"Intrinsic vs extrinsic motivation. Overjustification effect: external rewards can reduce intrinsic motivation.",
"Personality: psychoanalytic (Freud: id, ego, superego; defense mechanisms like repression, projection, displacement, sublimation, reaction formation), humanistic (Rogers, Maslow), trait (Big Five: OCEAN), behaviorist, social cognitive (Bandura: reciprocal determinism), biological.",
"Erikson's psychosocial stages run from trust vs mistrust (infancy) through identity vs role confusion (adolescence), intimacy vs isolation, generativity vs stagnation, and integrity vs despair (old age).",
"Attitudes have affective, behavioral and cognitive (ABC) parts. Cognitive dissonance: discomfort when beliefs and actions conflict, so one changes. Foot-in-the-door and door-in-the-face techniques.",
"Elaboration likelihood model: central route (strong arguments, high motivation) vs peripheral route (superficial cues like attractiveness)."
],[
["The Big Five traits?","Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism (OCEAN)."],
["Cognitive dissonance?","Discomfort from conflicting beliefs or behaviors, which pushes a change in one of them."],
["Sublimation?","Redirecting unacceptable impulses into socially acceptable activities."]]);

L("ps-disorder","PS","Psychological disorders",[
"Biopsychosocial model: biological, psychological and social factors all contribute. The DSM-5 is the diagnostic manual.",
"Major depressive disorder: at least 2 weeks of depressed mood or loss of interest plus other symptoms; linked to low serotonin/norepinephrine and high cortisol. Bipolar I: at least one manic episode. Bipolar II: hypomania plus major depression.",
"Schizophrenia: positive symptoms (hallucinations, delusions, disorganized speech; linked to excess dopamine) and negative symptoms (flat affect, avolition, alogia).",
"Anxiety disorders: generalized anxiety, panic disorder, specific phobias, social anxiety. OCD (obsessions + compulsions) and PTSD (re-experiencing, avoidance, arousal) have their own DSM-5 categories.",
"Personality disorder clusters: A, odd (paranoid, schizoid, schizotypal); B, dramatic (antisocial, borderline, histrionic, narcissistic); C, anxious (avoidant, dependent, obsessive-compulsive).",
"Neurological: Alzheimer's (amyloid plaques, tau tangles, ↓acetylcholine); Parkinson's (↓dopamine from the substantia nigra; tremor, slow movement)."
],[
["Bipolar I vs bipolar II?","I: at least one full manic episode. II: hypomania plus major depressive episodes."],
["Positive symptoms of schizophrenia?","Hallucinations, delusions, disorganized speech or behavior."],
["Neurotransmitter lost in Parkinson's disease?","Dopamine (substantia nigra)."]]);

L("ps-identity","PS","Self, identity and development",[
"Self-concept (who you think you are), self-esteem (how you value yourself), self-efficacy (belief you can succeed at a task), locus of control (internal vs external).",
"Social identity theory: people draw self-worth from the groups they belong to (gender, ethnic, national and other identities).",
"Kohlberg's moral development: preconventional (punishment and reward), conventional (rules, approval), postconventional (abstract principles).",
"Vygotsky: the zone of proximal development; learning happens through social interaction and scaffolding.",
"Mead: the 'I' (spontaneous self) and the 'me' (social self). Cooley's looking-glass self: we see ourselves as we think others see us.",
"Freud's psychosexual stages: oral, anal, phallic, latency, genital. Fixation shapes adult personality.",
"Attachment styles (Ainsworth's strange situation): secure, avoidant, ambivalent/resistant, disorganized."
],[
["Self-efficacy?","Belief in your ability to succeed at a specific task."],
["Kohlberg's three levels?","Preconventional, conventional, postconventional."],
["Looking-glass self?","Self-image formed from how we think others see us (Cooley)."]]);

L("ps-socpsych","PS","Social psychology",[
"Social facilitation: better performance on simple or well-learned tasks when others are watching, worse on hard tasks. Social loafing: less effort in groups.",
"Deindividuation: loss of self-awareness in crowds. Bystander effect: the more people present, the less likely anyone helps (diffusion of responsibility).",
"Group polarization: discussion makes group views more extreme. Groupthink: the desire for harmony overrides critical thinking.",
"Classic studies: Asch (conformity on line lengths), Milgram (obedience to authority), Zimbardo (prison roles).",
"Attribution: dispositional (internal) vs situational (external). Fundamental attribution error: overestimating disposition when judging others. Also the actor–observer bias and self-serving bias.",
"Prejudice (attitude), stereotype (belief), discrimination (behavior). Stereotype threat, self-fulfilling prophecy, just-world hypothesis, in-group bias.",
"Goffman's dramaturgical approach: impression management, front stage vs back stage."
],[
["Fundamental attribution error?","Overattributing others' behavior to their disposition instead of the situation."],
["Social facilitation?","Better on easy tasks, worse on hard tasks, when others are present."],
["Prejudice vs stereotype vs discrimination?","Attitude vs belief vs action."]]);

L("ps-socstruct","PS","Social structure and sociological theory",[
"Functionalism (Durkheim): society's parts work together for stability. Manifest functions are intended; latent functions are unintended.",
"Conflict theory (Marx): groups compete for scarce resources; focuses on power and inequality.",
"Symbolic interactionism (Mead, Blumer): meaning comes from everyday interaction and shared symbols.",
"Social constructionism: things like money and race exist through shared agreement. Rational choice / exchange theory: people weigh costs and benefits. Feminist theory: gender inequality.",
"Institutions: family, education (hidden curriculum, teacher expectancy), religion, government, economy, medicine (Parsons' sick role).",
"Culture: material vs symbolic; norms (folkways, mores, taboos), values, beliefs. Culture lag, culture shock, assimilation, multiculturalism, subcultures and countercultures.",
"Deviance theories: differential association (learned from others), labeling theory, strain theory (Merton)."
],[
["Which theory focuses on competition for scarce resources?","Conflict theory."],
["Manifest vs latent functions?","Manifest: intended consequences. Latent: unintended ones."],
["Labeling theory?","Deviance comes from being labeled deviant by society."]]);

L("ps-inequal","PS","Demographics and social inequality",[
"Demographic transition: high birth and death rates → death rate falls → birth rate falls → both low (industrialized). Fertility, mortality, migration (push and pull factors).",
"Stratification: socioeconomic status (SES); caste (closed) vs class (open) systems; meritocracy. Social mobility: intergenerational vs intragenerational; vertical vs horizontal.",
"Bourdieu: social capital (networks) and cultural capital (knowledge, skills, education that confer status).",
"Poverty: absolute (can't meet basic needs) vs relative (poor compared to others in society). Social reproduction passes inequality across generations. Residential segregation and environmental justice.",
"Health disparities: lower SES → worse health and less access to care. Social determinants of health.",
"Race and ethnicity are social constructs. Intersectionality: overlapping identities (race, gender, class) shape experience. Weber: class, status and power are separate dimensions.",
"Urbanization, gentrification, globalization."
],[
["Relative vs absolute poverty?","Relative: poor compared to society's standard. Absolute: can't meet basic needs."],
["Intergenerational mobility?","A change in social status between generations (parents vs children)."],
["Social capital vs cultural capital?","Social: your network. Cultural: knowledge, skills and education that confer status."]]);

// ---------- Physics ----------
L("phy-kin","PHY","Units and kinematics",[
"SI base units: m, kg, s, A, K, mol, cd. Know prefixes from nano (10⁻⁹) to giga (10⁹). 1 eV = 1.6 × 10⁻¹⁹ J.",
"Vectors (displacement, velocity, acceleration, force) have direction; scalars (distance, speed, mass, energy) don't.",
"Constant acceleration: v = v0 + at; Δx = v0t + ½at²; v² = v0² + 2aΔx; Δx = ½(v0 + v)t.",
"Free fall: a = g ≈ 10 m/s² downward. At the top of a vertical throw, v = 0 but a is still g.",
"Projectiles: horizontal velocity stays constant; vertical motion has a = −g. Time in the air is set by the vertical motion. Maximum range on level ground at 45°.",
"Handy values: sin 30° = 0.5, cos 30° ≈ 0.87, sin 45° ≈ 0.71, √2 ≈ 1.4, √3 ≈ 1.7."
],[
["Velocity and acceleration at the top of a projectile's path?","Vertical velocity is 0 (horizontal unchanged); acceleration is still g downward."],
["Which kinematics equation has no time term?","v² = v0² + 2aΔx."],
["Launch angle for maximum range on level ground?","45°."]]);

L("phy-force","PHY","Forces, Newton's laws and torque",[
"Newton 1: no net force → no change in velocity (inertia). Newton 2: F = ma. Newton 3: equal and opposite forces act on different objects.",
"Weight = mg. Normal force is perpendicular to the surface. On an incline: component along the slope = mg sin θ; perpendicular = mg cos θ.",
"Friction: static fs ≤ μsN (prevents motion); kinetic fk = μkN, and μk < μs.",
"Uniform circular motion: centripetal acceleration a = v²/r toward the center; Fc = mv²/r is supplied by tension, gravity, friction, etc.",
"Gravity: F = Gm1m2/r². Doubling the distance gives ¼ the force.",
"Torque τ = rF sin θ. Equilibrium needs ΣF = 0 (translational) and Στ = 0 (rotational)."
],[
["Force along a frictionless incline?","mg sin θ."],
["Centripetal force?","F = mv²/r, pointing toward the center."],
["Conditions for full equilibrium?","ΣF = 0 and Στ = 0."]]);

L("phy-energy","PHY","Work, energy, power and momentum",[
"Work W = Fd cos θ (joules). Only the force component along the displacement does work. Centripetal force does no work.",
"KE = ½mv²; gravitational PE = mgh; spring PE = ½kx², with Hooke's law F = −kx.",
"Work–energy theorem: Wnet = ΔKE. With only conservative forces (gravity, springs, electrostatic), mechanical energy is conserved. Friction is nonconservative (energy → heat).",
"Power P = W/t = Fv (watts).",
"Momentum p = mv. Impulse J = FΔt = Δp. Momentum is conserved in every collision with no external force. Elastic: KE also conserved. Perfectly inelastic: objects stick and the most KE is lost.",
"Simple machines (ramps, pulleys, levers) reduce the force needed but increase the distance; ideally the work is the same."
],[
["Work–energy theorem?","Net work = change in kinetic energy."],
["What is conserved in an inelastic collision?","Momentum (not kinetic energy)."],
["Power in terms of force and velocity?","P = Fv."]]);

L("phy-fluid","PHY","Fluids",[
"Density ρ = m/V; water = 1000 kg/m³ = 1 g/cm³. Specific gravity = ρ / ρwater.",
"Pressure P = F/A. Hydrostatic pressure: P = P0 + ρgh (gauge pressure = ρgh). Pascal's principle: pressure on an enclosed fluid spreads equally (hydraulic lift: F1/A1 = F2/A2).",
"Archimedes: buoyant force = ρfluid × Vsubmerged × g = weight of fluid displaced. Fraction submerged = ρobject / ρfluid.",
"Continuity: A1v1 = A2v2. Narrower pipe → faster flow.",
"Bernoulli: P + ½ρv² + ρgh = constant. Faster flow → lower pressure (Venturi effect).",
"Poiseuille: flow Q = πr⁴ΔP / (8ηL). Radius dominates (r⁴): halving the radius cuts flow 16-fold. This applies to blood vessels."
],[
["Buoyant force equals?","The weight of the fluid displaced (ρfluid × V × g)."],
["In a narrow section of pipe: speed and pressure?","Speed ↑, pressure ↓."],
["A vessel's radius halves. Effect on flow (Poiseuille)?","Flow drops 16-fold."]]);

L("phy-thermo","PHY","Thermodynamics and heat transfer",[
"Zeroth law: thermal equilibrium defines temperature. K = °C + 273.",
"First law: ΔU = Q − W, where W is work done BY the system. For a gas, W = PΔV.",
"Processes: isothermal (ΔU = 0, so Q = W), adiabatic (Q = 0), isobaric (constant P), isochoric (constant V, so W = 0). Work = area under the P–V curve.",
"Second law: the entropy of an isolated system never decreases; heat flows from hot to cold on its own.",
"Heat transfer: conduction (direct contact), convection (fluid movement), radiation (electromagnetic waves; needs no medium).",
"Thermal expansion: ΔL = αLΔT; ΔV = βVΔT. Phase change: q = mL."
],[
["First law of thermodynamics?","ΔU = Q − W."],
["Which process has Q = 0?","Adiabatic."],
["Work done in an isochoric process?","Zero (no volume change)."]]);

L("phy-estat","PHY","Electrostatics",[
"Coulomb's law: F = kq1q2/r² (k = 9 × 10⁹ N·m²/C²). Like charges repel.",
"Electric field E = F/q = kQ/r² (N/C, or V/m). Field lines point away from + and toward −.",
"Electric potential energy U = kq1q2/r. Electric potential V = kQ/r (a scalar, in volts). In a uniform field, ΔV = Ed.",
"Work W = qΔV. Positive charges move toward lower potential on their own; negative charges toward higher.",
"Equipotential lines are perpendicular to field lines; moving along one takes no work.",
"Dipole: two opposite charges separated by d, dipole moment p = qd. In a uniform field it feels a torque but no net force."
],[
["Coulomb's law?","F = kq1q2/r²."],
["One charge doubles and the distance doubles. New force?","½ of the original (×2 ÷ 4)."],
["Work to move a charge along an equipotential line?","Zero."]]);

L("phy-circ","PHY","Circuits",[
"Current I = Q/t (amps). Conventional current flows from + to −. Ohm's law: V = IR.",
"Resistance R = ρL/A: longer and thinner wires resist more.",
"Series resistors: Req = R1 + R2 (same current). Parallel: 1/Req = 1/R1 + 1/R2 (same voltage); Req is smaller than the smallest resistor.",
"Power P = IV = I²R = V²/R.",
"Kirchhoff: junction rule (current in = current out); loop rule (voltage changes around a loop sum to 0).",
"Capacitors: C = Q/V; parallel plates C = ε0A/d; energy U = ½CV². In parallel, capacitances add; in series, they combine like parallel resistors. A dielectric raises C by a factor κ.",
"Ammeters go in series (low resistance); voltmeters go in parallel (high resistance)."
],[
["Two 4 Ω resistors in parallel: Req?","2 Ω."],
["Electric power formulas?","P = IV = I²R = V²/R."],
["Effect of a dielectric on a capacitor?","Capacitance increases by a factor κ."]]);

L("phy-mag","PHY","Magnetism",[
"Magnetic field B is measured in tesla (T). Moving charges and currents create magnetic fields.",
"Force on a moving charge: F = qvB sin θ (zero if v is parallel to B). Direction by the right-hand rule; flip it for negative charges.",
"Force on a current-carrying wire: F = ILB sin θ.",
"A charge moving perpendicular to B travels in a circle: qvB = mv²/r, so r = mv/(qB). The magnetic force does no work because it's always perpendicular to velocity.",
"Field around a long straight wire: B = μ0I/(2πr), circling the wire.",
"Materials: diamagnetic (all electrons paired, weakly repelled), paramagnetic (unpaired electrons, weakly attracted), ferromagnetic (Fe, Ni, Co; strongly attracted)."
],[
["Magnetic force on a charge moving parallel to B?","Zero."],
["Does the magnetic force do work on a moving charge?","No; it's always perpendicular to velocity."],
["Radius of a charged particle's circular path in a magnetic field?","r = mv/(qB)."]]);

L("phy-wave","PHY","Waves and sound",[
"v = fλ; period T = 1/f. Transverse waves (light, strings) vs longitudinal waves (sound).",
"Superposition: in phase → constructive; 180° out of phase → destructive. Beat frequency = |f1 − f2|.",
"Standing waves: strings and open pipes λ = 2L/n (all harmonics). Pipe closed at one end: λ = 4L/n, odd harmonics only.",
"Speed of sound: solids > liquids > gases; about 340 m/s in air. Sound needs a medium.",
"Intensity I = P/A, falling as 1/r² from a point source. Decibels: β = 10 log(I/I0). Each 10× in intensity adds 10 dB.",
"Doppler effect: source and observer approaching → higher observed frequency; moving apart → lower.",
"Ultrasound images by reflected high-frequency sound; Doppler ultrasound measures blood flow."
],[
["Intensity increases 100×. Change in dB?","+20 dB."],
["Harmonics in a pipe closed at one end?","Odd harmonics only; λ = 4L/n."],
["A sound source moves toward you. Observed frequency?","Higher."]]);

L("phy-optics","PHY","Light and optics",[
"EM spectrum, long to short wavelength: radio, microwave, infrared, visible (red ~700 nm to violet ~400 nm), UV, X-ray, gamma. c = fλ = 3 × 10⁸ m/s; photon energy E = hf.",
"Refraction: n = c/v. Snell's law: n1 sin θ1 = n2 sin θ2. Entering a higher n bends light toward the normal. Total internal reflection: going from high n to low n beyond the critical angle (sin θc = n2/n1).",
"Mirrors and lenses: 1/f = 1/o + 1/i; magnification m = −i/o. For mirrors f = R/2. Lens power P = 1/f (diopters, f in meters).",
"Signs: converging (concave mirror, convex lens) f > 0; diverging (convex mirror, concave lens) f < 0. Real images are inverted (i > 0); virtual images are upright (i < 0).",
"Diverging lenses and convex mirrors always make virtual, upright, smaller images. Nearsightedness (myopia) is corrected with a diverging lens; farsightedness with a converging lens.",
"Wave behavior: diffraction, interference (double slit bright fringes: d sin θ = mλ), polarization. Dispersion: shorter wavelengths (violet) bend more."
],[
["Snell's law?","n1 sin θ1 = n2 sin θ2."],
["Conditions for total internal reflection?","Light goes from higher n to lower n at more than the critical angle."],
["Lens to correct nearsightedness?","Diverging (concave) lens."],
["Object 30 cm from a converging lens with f = 10 cm. Image distance?","15 cm (1/10 = 1/30 + 1/i); real and inverted."]]);

L("phy-nuc","PHY","Atomic and nuclear physics",[
"Photoelectric effect: KEmax = hf − W (work function). Below the threshold frequency no electrons are emitted, however bright the light. Brighter light means more electrons, not faster ones.",
"Mass defect: the mass lost when a nucleus forms becomes binding energy, E = mc².",
"Decay: α (helium-4 nucleus: A − 4, Z − 2); β− (neutron → proton + electron: Z + 1); β+ (proton → neutron + positron: Z − 1); electron capture (Z − 1); γ (energy only, no change in A or Z).",
"Half-life: amount left = (½)^(t / t½). After 3 half-lives, 12.5% remains.",
"Fission splits heavy nuclei; fusion joins light ones. Both release energy by moving toward iron-56, the most stable nucleus per nucleon.",
"Fluorescence: a substance absorbs a high-energy (UV) photon and emits lower-energy visible light."
],[
["What changes in β− decay?","A neutron becomes a proton: Z + 1, A unchanged."],
["Above threshold, what does brighter light change in the photoelectric effect?","More electrons are emitted; their max KE stays the same."],
["Fraction remaining after 4 half-lives?","1/16 (6.25%)."]]);

// ---------- Organic Chemistry ----------
L("oc-name","OC","Nomenclature and functional groups",[
"IUPAC: find the longest chain containing the highest-priority group, number it so that group gets the lowest number, and list substituents alphabetically.",
"Priority, high to low: carboxylic acid > anhydride > ester > amide > aldehyde > ketone > alcohol > amine > alkene/alkyne > alkane.",
"Suffixes: -oic acid, -oate (ester), -amide, -al, -one, -ol, -amine. Prefixes: oxo- (carbonyl), hydroxy-, amino-.",
"Common names: formaldehyde (methanal), acetaldehyde (ethanal), acetone (propan-2-one), acetic acid (ethanoic acid), isopropyl, tert-butyl.",
"Recognize: ether (R–O–R), ester (RCOOR'), amide (RCONR2), imine (C=N), enamine, hemiacetal/acetal, anhydride, nitrile (C≡N).",
"Degrees of unsaturation = (2C + 2 + N − H − X) / 2 = rings + π bonds."
],[
["Highest-priority functional group?","Carboxylic acid."],
["IUPAC name of acetone?","Propan-2-one (propanone)."],
["Degrees of unsaturation in C6H6?","4 (one ring + three π bonds)."]]);

L("oc-stereo","OC","Isomerism and stereochemistry",[
"Constitutional (structural) isomers: same formula, different connections. Stereoisomers: same connections, different 3D arrangement.",
"A chiral center is a carbon with 4 different groups. Maximum stereoisomers = 2ⁿ (n = chiral centers).",
"Enantiomers: non-superimposable mirror images (every center flipped); identical physical properties except the direction they rotate plane-polarized light. Diastereomers: not mirror images (some centers flipped); different physical properties.",
"Meso compounds have chiral centers but an internal mirror plane, so they're achiral and optically inactive. A racemic mixture (50:50 enantiomers) shows no net rotation.",
"R/S: rank by CIP (higher atomic number first), point the lowest priority away, then 1→2→3 clockwise = R. If the lowest priority faces you, reverse the answer.",
"E/Z: Z = higher priorities on the same side. (+)/(−) rotation is measured with a polarimeter; it can't be predicted from R/S.",
"Conformations: in Newman projections, anti is most stable and eclipsed least. On a cyclohexane chair, bulky groups prefer equatorial."
],[
["Enantiomers vs diastereomers?","Enantiomers: mirror images, all centers inverted. Diastereomers: not mirror images, some centers inverted."],
["Meso compound?","Has chiral centers but an internal plane of symmetry; optically inactive."],
["Where do bulky groups prefer to sit on a cyclohexane chair?","Equatorial."]]);

L("oc-mech","OC","Reaction fundamentals: SN1, SN2, oxidation and reduction",[
"Nucleophiles are electron-rich (lone pairs, π bonds). Electrophiles are electron-poor (carbonyl carbons, carbocations). Good leaving groups are weak bases: I− > Br− > Cl− > F−; tosylates and water are excellent.",
"SN2: one step, backside attack, inversion of configuration. Best at methyl > 1° > 2° (not 3°), with a strong nucleophile in a polar aprotic solvent (DMSO, acetone). Rate = k[substrate][Nu].",
"SN1: two steps through a carbocation, so the product is racemized. Best at 3° > 2°, with a weak nucleophile in a polar protic solvent (water, alcohols). Rate = k[substrate].",
"Carbocation stability: 3° > 2° > 1° > methyl; resonance (allylic, benzylic) also stabilizes. SN1 can rearrange via hydride or methyl shifts.",
"Nucleophilicity rises with negative charge, falls with electronegativity, and in protic solvents rises down a group (I− > F−). Bulky bases like tert-butoxide are poor nucleophiles.",
"Oxidation adds bonds to O: PCC stops primary alcohols at aldehydes; KMnO4, CrO3 and Jones reagent go to carboxylic acids. Reduction: LiAlH4 is strong (reduces acids and esters); NaBH4 is mild (aldehydes and ketones only)."
],[
["SN2 stereochemistry?","Inversion of configuration (backside attack)."],
["Solvent that favors SN1?","Polar protic."],
["LiAlH4 vs NaBH4?","LiAlH4 reduces esters and acids; NaBH4 only aldehydes and ketones."],
["What does PCC do to a primary alcohol?","Oxidizes it to an aldehyde and stops there."]]);

L("oc-carbonyl","OC","Alcohols, aldehydes and ketones",[
"Alcohols hydrogen bond, so they have high boiling points. Phenols are more acidic than alcohols because the phenoxide ion is resonance-stabilized. Mesylates and tosylates turn OH into a good leaving group.",
"Protecting groups: an aldehyde or ketone plus a diol forms an acetal, which is stable to bases and nucleophiles and removed with acid.",
"The carbonyl carbon is electrophilic, so nucleophilic addition is the key reaction. Aldehydes are more reactive than ketones (less steric hindrance, less electron donation).",
"Additions: alcohols give hemiacetals then acetals; primary amines give imines; secondary amines give enamines; HCN gives cyanohydrins.",
"α-hydrogens are acidic (pKa ~20) because the enolate is resonance-stabilized. Keto–enol tautomerization usually favors the keto form.",
"Aldol: an enolate attacks another carbonyl → β-hydroxy carbonyl → with heat, dehydrates to an α,β-unsaturated carbonyl. Kinetic enolate: bulky base (LDA), cold. Thermodynamic enolate: more substituted, warmer."
],[
["Why are α-hydrogens acidic?","The conjugate base (the enolate) is resonance-stabilized."],
["Ketone + primary amine gives?","An imine."],
["Aldol product before dehydration?","A β-hydroxy aldehyde or ketone."]]);

L("oc-acid","OC","Carboxylic acids and derivatives",[
"Carboxylic acids (pKa ~4–5) are acidic because the carboxylate is resonance-stabilized. Nearby electron-withdrawing groups make them more acidic.",
"Derivative reactivity, most to least: acid chlorides > anhydrides > esters ≈ carboxylic acids > amides. More reactive derivatives can be turned into less reactive ones.",
"Nucleophilic acyl substitution: addition, then elimination through a tetrahedral intermediate; the C=O comes back.",
"Fischer esterification: acid + alcohol (acid catalyst) → ester + water. Saponification: ester + NaOH → carboxylate salt (soap) + alcohol.",
"Amides are very stable (nitrogen's lone pair is delocalized into the carbonyl), which is why peptide bonds last. β-lactams are strained and reactive (penicillin).",
"β-keto acids lose CO2 when heated (decarboxylation)."
],[
["Most reactive carboxylic acid derivative?","Acid chlorides (acyl halides)."],
["Saponification?","Base hydrolysis of an ester → carboxylate salt (soap) + alcohol."],
["Why are amides the least reactive derivative?","Nitrogen's lone pair is delocalized into the carbonyl, stabilizing it."]]);

L("oc-spec","OC","Spectroscopy and separations",[
"IR: broad O–H ~3300 cm⁻¹ (alcohol); very broad 2500–3300 (carboxylic acid); N–H ~3300 (sharper); C=O sharp ~1700; C≡N or C≡C ~2200. Below 1500 is the fingerprint region.",
"¹H NMR: number of peaks = distinct H environments; integration = number of H; splitting follows n + 1. Shifts: alkyl 0–2 ppm, next to C=O 2–2.5, next to O 3–4, alkene 4.5–6.5, aromatic 6.5–8, aldehyde 9–10, carboxylic acid 10–12. Electron-withdrawing groups shift peaks downfield (higher ppm).",
"UV-Vis: conjugated systems absorb; more conjugation → longer wavelength absorbed. Mass spec: m/z and the molecular ion peak; Br gives M and M+2 peaks at 1:1, Cl at 3:1.",
"Extraction: acids move into an aqueous base layer as salts; bases move into an aqueous acid layer. Like dissolves like.",
"Distillation: simple (boiling points differ by > 25°C), fractional (closer boiling points), vacuum (high-boiling or heat-sensitive compounds). Recrystallization: dissolve hot, crystallize cold.",
"Chromatography: on polar silica TLC, less polar compounds travel farther (higher Rf). Column, GC and HPLC follow the same polarity logic."
],[
["IR peak near 1700 cm⁻¹?","C=O (carbonyl)."],
["¹H NMR shift of an aldehyde proton?","About 9–10 ppm."],
["On silica TLC, which compound travels farther?","The less polar one (higher Rf)."]]);

// ---------- Biology ----------
L("bio-cell","BIO","Cell biology and organelles",[
"Cell theory: all living things are made of cells; the cell is the basic unit of life; cells come from existing cells.",
"Eukaryotic organelles: nucleus (DNA; the nucleolus makes rRNA), mitochondria (own circular DNA, inherited from the mother), rough ER (secreted and membrane proteins), smooth ER (lipids, detox, Ca²⁺ storage), Golgi (modify, sort, package), lysosomes (acidic hydrolases), peroxisomes (H2O2, very-long-chain fatty acids).",
"Cytoskeleton: microfilaments (actin; movement, cytokinesis), microtubules (tubulin; mitotic spindle, cilia and flagella in a 9+2 pattern, tracks for kinesin and dynein), intermediate filaments (keratin, desmin; structure).",
"Prokaryotes: no nucleus or membrane-bound organelles, 70S ribosomes, circular DNA, cell wall (peptidoglycan in bacteria).",
"Tissue types: epithelial (linings; apical and basal sides), connective (bone, blood, cartilage), muscle, nervous.",
"A signal sequence sends a protein to the ER; proteins without one stay in the cytosol."
],[
["Where are secreted proteins made?","On ribosomes of the rough ER."],
["Which cytoskeletal element forms the mitotic spindle?","Microtubules."],
["What do peroxisomes do?","Break down H2O2 and very-long-chain fatty acids."]]);

L("bio-divide","BIO","Cell cycle, mitosis and meiosis",[
"Cell cycle: G1 (growth; restriction point), S (DNA replication), G2 (preparation), M (mitosis). G0 = resting. Checkpoints at G1/S (p53) and G2/M; cyclins and CDKs drive progress.",
"Mitosis (PMAT): prophase (chromosomes condense, spindle forms), metaphase (chromosomes line up), anaphase (sister chromatids separate), telophase (nuclear envelopes reform). Result: 2 identical diploid cells.",
"Meiosis I: homologous chromosomes pair (synapsis) and cross over in prophase I, then separate (reductional division). Meiosis II: sister chromatids separate, like mitosis. Result: 4 haploid cells.",
"Nondisjunction → aneuploidy (trisomy 21, for example).",
"Sources of genetic variation: crossing over, independent assortment, random fertilization.",
"Spermatogenesis: 4 sperm per meiosis, continuous from puberty. Oogenesis: 1 egg plus polar bodies; arrested in prophase I until puberty, then in metaphase II until fertilization."
],[
["When do homologous chromosomes separate?","Anaphase I of meiosis."],
["What happens in S phase?","DNA replication."],
["Where is the secondary oocyte arrested until fertilization?","Metaphase II."]]);

L("bio-gen","BIO","Genetics and Hardy–Weinberg",[
"Mendel: law of segregation (alleles separate into different gametes) and law of independent assortment (genes on different chromosomes sort independently).",
"Aa × Aa → 3:1 phenotypes, 1:2:1 genotypes. AaBb × AaBb → 9:3:3:1. Test cross: unknown × homozygous recessive.",
"Incomplete dominance (blending), codominance (both shown, like AB blood type), penetrance (% with the genotype who show the trait), expressivity (how strongly it shows).",
"X-linked recessive: mostly males affected; never passed father to son. Mitochondrial: from the mother to all her children.",
"Linkage: genes close together rarely recombine. Recombination frequency (%) ≈ map distance (centimorgans).",
"Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1. Assumes a large population, random mating, no mutation, no migration, no selection."
],[
["Hardy–Weinberg: q² = 0.04. Carrier frequency?","q = 0.2, p = 0.8, so 2pq = 0.32."],
["The five Hardy–Weinberg assumptions?","Large population, random mating, no mutation, no migration, no natural selection."],
["Hallmark of X-linked recessive inheritance?","Mostly males affected; no father-to-son transmission."]]);

L("bio-evo","BIO","Evolution",[
"Natural selection needs variation, heritability, and differential reproduction. Fitness = reproductive success.",
"Selection types: stabilizing (favors the average), directional (favors one extreme), disruptive (favors both extremes).",
"Genetic drift: random change, strongest in small populations (bottleneck and founder effects). Gene flow (migration) makes populations more alike.",
"Speciation: allopatric (geographic separation) or sympatric. Prezygotic barriers (temporal, behavioral, mechanical, gametic, habitat) vs postzygotic barriers (hybrid inviability, sterility, breakdown).",
"Convergent evolution → analogous structures. Divergent evolution → homologous structures. Parallel evolution.",
"Inclusive fitness and kin selection explain altruism toward relatives. Punctuated equilibrium vs gradualism."
],[
["Founder effect?","Reduced genetic variation when a small group starts a new population."],
["Selection that favors both extremes?","Disruptive selection."],
["Is hybrid sterility a prezygotic or postzygotic barrier?","Postzygotic."]]);

L("bio-micro","BIO","Microbiology",[
"Bacterial shapes: cocci (spheres), bacilli (rods), spirilli (spirals). Gram-positive: thick peptidoglycan (stains purple). Gram-negative: thin peptidoglycan plus an outer membrane with LPS (stains pink).",
"Bacterial gene exchange: transformation (take up free DNA), conjugation (through a sex pilus; F plasmid), transduction (carried by a bacteriophage). Transposons jump within a genome.",
"Growth phases: lag, exponential (log), stationary, death. Oxygen use: obligate aerobes, obligate anaerobes, facultative anaerobes, aerotolerant anaerobes.",
"Viruses: protein capsid around DNA or RNA; obligate intracellular parasites. Lytic cycle (bursts the cell) vs lysogenic cycle (integrates as a prophage). Retroviruses like HIV carry reverse transcriptase.",
"Positive-sense RNA can be translated directly. Negative-sense RNA needs an RNA-dependent RNA polymerase packaged in the virus.",
"Prions: misfolded proteins that make normal proteins misfold (into β-sheets). Viroids: small infectious RNAs (in plants). Fungi: eukaryotes with chitin cell walls."
],[
["Three ways bacteria exchange DNA?","Transformation, conjugation, transduction."],
["Gram-negative vs gram-positive walls?","Gram-negative: thin peptidoglycan plus outer membrane (LPS). Gram-positive: thick peptidoglycan."],
["Enzyme carried by retroviruses?","Reverse transcriptase (RNA → DNA)."]]);

L("bio-embryo","BIO","Embryology and development",[
"Fertilization (ampulla of the fallopian tube) → zygote → cleavage → morula → blastocyst (inner cell mass + trophoblast) → implantation in the endometrium.",
"Gastrulation forms 3 germ layers. Ectoderm: nervous system, epidermis, hair, nails, lens. Mesoderm: muscle, bone, heart, blood, kidneys, gonads, connective tissue. Endoderm: gut lining, liver, pancreas, lungs, bladder lining.",
"Neurulation: the notochord induces ectoderm to form the neural tube (brain and spinal cord). Neural crest cells form the peripheral nervous system, melanocytes and the adrenal medulla.",
"Potency: totipotent → pluripotent (embryonic stem cells) → multipotent → unipotent. Determination (commitment) comes before differentiation.",
"Induction (cells influence neighbors) and apoptosis (programmed death, e.g., removing the webbing between fingers).",
"Fetal circulation bypasses the lungs and liver: foramen ovale (right atrium → left atrium), ductus arteriosus (pulmonary artery → aorta), ductus venosus (bypasses the liver). Fetal hemoglobin has higher O2 affinity than adult hemoglobin."
],[
["Germ layer that forms the nervous system?","Ectoderm."],
["Germ layer that forms the kidneys and heart?","Mesoderm."],
["What does the foramen ovale do?","Shunts blood from the right atrium to the left atrium, bypassing the fetal lungs."]]);

L("bio-nerve","BIO","Nervous system and action potentials",[
"Neuron: dendrites → cell body → axon hillock (where signals are summed) → axon → terminals. Myelin (oligodendrocytes in the CNS, Schwann cells in the PNS) allows saltatory conduction between nodes of Ranvier.",
"Resting potential ≈ −70 mV. At threshold (~−55 mV), voltage-gated Na+ channels open (depolarization). Then Na+ channels inactivate and K+ channels open (repolarization), overshooting into hyperpolarization.",
"Absolute refractory period: Na+ channels are inactivated, so no new action potential. Relative refractory period: a stronger stimulus is needed. Action potentials are all-or-none; stimulus strength is coded by firing frequency.",
"Synapse: Ca²⁺ enters the terminal → neurotransmitter is released by exocytosis → binds receptors. EPSPs and IPSPs add up by temporal and spatial summation.",
"Divisions: CNS vs PNS; somatic (voluntary) vs autonomic. Sympathetic = fight or flight (norepinephrine). Parasympathetic = rest and digest (acetylcholine; vagus nerve).",
"Reflex arc: sensory (afferent) neuron → interneuron → motor (efferent) neuron. Brain regions: cerebellum (coordination), medulla (breathing, heart rate), hypothalamus (homeostasis), thalamus (sensory relay)."
],[
["What causes depolarization?","Voltage-gated Na+ channels open and Na+ rushes in."],
["What triggers neurotransmitter release?","Ca²⁺ entering the axon terminal through voltage-gated channels."],
["Myelinating cells in the CNS vs PNS?","Oligodendrocytes (CNS), Schwann cells (PNS)."]]);

L("bio-endo","BIO","Endocrine system",[
"Peptide hormones: water-soluble, bind surface receptors, act through second messengers (cAMP, IP3/Ca²⁺); fast and short-lived. Steroid hormones: lipid-soluble, bind intracellular receptors, change transcription; slower and longer-lasting.",
"Hypothalamus → anterior pituitary: TRH → TSH, CRH → ACTH, GnRH → FSH and LH, GHRH → GH; dopamine inhibits prolactin. The posterior pituitary releases ADH and oxytocin, which are made in the hypothalamus.",
"Anterior pituitary hormones (FLAT PEG): FSH, LH, ACTH, TSH, Prolactin, Endorphins, GH.",
"Thyroid: T3/T4 (↑metabolic rate) and calcitonin (↓blood Ca²⁺). Parathyroid: PTH (↑blood Ca²⁺, activates vitamin D).",
"Adrenal cortex: cortisol (glucocorticoid), aldosterone (mineralocorticoid: keeps Na+, excretes K+), androgens. Adrenal medulla: epinephrine and norepinephrine.",
"Pancreas: insulin from β cells (↓glucose), glucagon from α cells (↑glucose), somatostatin from δ cells. Most control is negative feedback; positive feedback examples: oxytocin in labor and the LH surge."
],[
["Where are steroid vs peptide hormone receptors?","Steroid: inside the cell. Peptide: on the cell surface (second messengers)."],
["Which hormone raises blood calcium?","Parathyroid hormone (PTH)."],
["Where is ADH made and where is it released?","Made in the hypothalamus; released from the posterior pituitary."]]);

L("bio-cardio","BIO","Cardiovascular system and blood",[
"Blood path: right atrium → tricuspid valve → right ventricle → pulmonary valve → pulmonary arteries → lungs → pulmonary veins → left atrium → mitral valve → left ventricle → aortic valve → aorta.",
"Conduction: SA node (pacemaker) → AV node (delay) → bundle of His → Purkinje fibers.",
"Cardiac output = heart rate × stroke volume. Blood pressure = cardiac output × total peripheral resistance.",
"Arteries carry blood away from the heart (high pressure); veins return it (low pressure, valves); capillaries exchange. Starling forces: hydrostatic pressure pushes fluid out at the arteriole end; oncotic pressure pulls it back at the venule end.",
"Blood: plasma, RBCs (no nucleus or mitochondria; carry O2 on hemoglobin), WBCs, platelets. Clotting: thrombin converts fibrinogen → fibrin.",
"ABO: A and B are codominant; type O is the universal RBC donor, AB the universal recipient. Rh+ is dominant. Most CO2 travels as bicarbonate, made by carbonic anhydrase in RBCs."
],[
["Pacemaker of the heart?","The SA node."],
["Cardiac output formula?","CO = heart rate × stroke volume."],
["How is most CO2 carried in the blood?","As bicarbonate (HCO3−)."],
["Valve between the left atrium and left ventricle?","The mitral (bicuspid) valve."]]);

L("bio-resp","BIO","Respiratory system",[
"Airway: nares → pharynx → larynx → trachea → bronchi → bronchioles → alveoli, where gases exchange by diffusion.",
"Inhaling is active: the diaphragm and external intercostals contract, chest volume ↑, intrapleural pressure ↓, and air flows in (negative-pressure breathing). Exhaling is usually passive.",
"Surfactant lowers surface tension in the alveoli so they don't collapse.",
"The medulla controls breathing, driven mostly by CO2 (sensed as H+). More CO2 → faster breathing.",
"Bicarbonate buffer: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3−. Hyperventilation → less CO2 → respiratory alkalosis. Hypoventilation → respiratory acidosis.",
"Lung volumes: tidal volume, vital capacity, residual volume (can't be exhaled), total lung capacity."
],[
["Main driver of breathing rate?","Blood CO2 (H+) sensed by chemoreceptors."],
["Effect of hyperventilation on blood pH?","pH rises (respiratory alkalosis) because CO2 falls."],
["What does surfactant do?","Lowers alveolar surface tension so alveoli don't collapse."]]);

L("bio-immune","BIO","Immune system",[
"Innate (nonspecific) defenses: skin, mucus, lysozyme, complement, macrophages, neutrophils, NK cells, dendritic cells, mast cells, inflammation, interferons.",
"Adaptive (specific) defenses: B cells (humoral, make antibodies, mature in bone marrow) and T cells (cell-mediated, mature in the thymus).",
"MHC I: on all nucleated cells; shows internal (endogenous) antigens to CD8+ cytotoxic T cells. MHC II: on antigen-presenting cells; shows external (exogenous) antigens to CD4+ helper T cells.",
"Antibodies: IgG (most common, crosses the placenta), IgA (secretions, breast milk), IgM (first made, pentamer), IgE (allergies, parasites), IgD.",
"Active immunity: your body makes the antibodies (infection, vaccine). Passive immunity: you receive antibodies (placenta, breast milk, antiserum).",
"Memory cells make the second response faster and stronger. Autoimmunity = attack on self. Allergies = IgE on mast cells releasing histamine."
],[
["MHC I vs MHC II?","MHC I: all nucleated cells, internal antigens, CD8+ T cells. MHC II: antigen-presenting cells, external antigens, CD4+ T cells."],
["Which antibody crosses the placenta?","IgG."],
["Where do T cells mature?","The thymus."]]);

L("bio-renal","BIO","Renal system",[
"Nephron path: glomerulus → Bowman's capsule → proximal convoluted tubule → loop of Henle → distal convoluted tubule → collecting duct.",
"Three processes: filtration (at the glomerulus, driven by pressure), secretion, and reabsorption. The PCT reabsorbs glucose, amino acids, and most Na+ and water.",
"Descending loop: permeable to water, not salt. Ascending loop: pumps salt out, impermeable to water. Together they build the medulla's concentration gradient (countercurrent multiplier).",
"ADH (vasopressin) adds aquaporins to the collecting duct → more water reabsorbed → concentrated urine. Alcohol and caffeine inhibit ADH.",
"Aldosterone ↑ Na+ reabsorption (and K+ secretion) in the DCT and collecting duct; water follows, raising blood pressure. Low blood pressure triggers the renin–angiotensin–aldosterone system.",
"The kidneys control pH by secreting H+ and reabsorbing HCO3−. Glucose in the urine means the filtered load exceeded the reabsorption maximum (as in diabetes)."
],[
["Which limb of the loop of Henle is permeable to water?","The descending limb."],
["What does ADH do in the kidney?","Adds aquaporins to the collecting duct so more water is reabsorbed."],
["What triggers renin release?","Low blood pressure (low renal perfusion)."]]);

L("bio-digest","BIO","Digestive system",[
"Mouth: salivary amylase starts starch digestion. Stomach: parietal cells secrete HCl and intrinsic factor (needed for B12); chief cells secrete pepsinogen, which becomes pepsin.",
"Small intestine: the duodenum digests; the jejunum and ileum absorb (villi, microvilli). The ileum absorbs B12 and bile salts.",
"Exocrine pancreas: bicarbonate, trypsinogen (activated by enteropeptidase), chymotrypsinogen, pancreatic amylase, lipase.",
"The liver makes bile to emulsify fat; the gallbladder stores it. Fats → micelles → enterocytes → chylomicrons → lacteals (lymph). Sugars and amino acids → capillaries → hepatic portal vein → liver.",
"Hormones: gastrin (↑HCl), secretin (↑pancreatic bicarbonate), CCK (↑bile release and pancreatic enzymes; satiety).",
"The large intestine absorbs water and electrolytes; gut bacteria make vitamin K and biotin. Parasympathetic activity ↑ digestion."
],[
["Which stomach cells secrete HCl?","Parietal cells."],
["What does CCK do?","Triggers gallbladder bile release and pancreatic enzyme secretion."],
["How do absorbed fats enter circulation?","As chylomicrons into lacteals (lymph)."]]);

L("bio-musc","BIO","Musculoskeletal system and skin",[
"Sarcomere: bounded by Z-lines. The A band (length of myosin) stays constant; the H zone and I band shrink during contraction.",
"Contraction: action potential → T-tubules → sarcoplasmic reticulum releases Ca²⁺ → Ca²⁺ binds troponin → tropomyosin moves → myosin binds actin → power stroke. ATP is needed for myosin to let go (no ATP → rigor mortis).",
"Muscle types: skeletal (striated, voluntary, many nuclei), cardiac (striated, involuntary, intercalated discs), smooth (not striated, involuntary).",
"Fiber types: slow-twitch red fibers (oxidative, rich in myoglobin) vs fast-twitch white fibers (glycolytic).",
"Bone: osteoblasts build it, osteoclasts break it down. Compact bone (osteons) and spongy bone (red marrow). Cartilage is made by chondrocytes and has no blood supply. Ligaments connect bone to bone; tendons connect muscle to bone.",
"Skin: epidermis (keratinocytes; stratum basale up to stratum corneum), dermis (sweat glands, receptors), hypodermis (fat). Thermoregulation: sweating, vasodilation or vasoconstriction, shivering."
],[
["What does Ca²⁺ bind to start skeletal muscle contraction?","Troponin."],
["Which sarcomere band stays the same length?","The A band."],
["Osteoblasts vs osteoclasts?","Osteoblasts build bone; osteoclasts break it down."]]);

L("bio-repro","BIO","Reproductive system",[
"Male: seminiferous tubules make sperm (Sertoli cells nourish them; stimulated by FSH). Leydig cells make testosterone (stimulated by LH). Sperm path (SEVE(N) UP): seminiferous tubules, epididymis, vas deferens, ejaculatory duct, (nothing), urethra, penis.",
"Female: ovaries (follicles), fallopian tubes (where fertilization happens), uterus (endometrium).",
"Menstrual cycle: follicular phase (FSH → follicle growth, estrogen ↑), then the LH surge (from estrogen's positive feedback) triggers ovulation around day 14. Luteal phase: the corpus luteum makes progesterone. Without pregnancy, menstruation follows.",
"Pregnancy: hCG from the trophoblast keeps the corpus luteum alive during the first trimester; later the placenta makes progesterone and estrogen itself.",
"Menopause: the ovaries stop responding, so estrogen and progesterone fall and FSH and LH rise.",
"Sex determination: the SRY gene on the Y chromosome triggers testis development."
],[
["What triggers ovulation?","The LH surge."],
["What maintains the corpus luteum in early pregnancy?","hCG."],
["What do Leydig cells make?","Testosterone (stimulated by LH)."]]);

const LESSON = Object.fromEntries(LESSONS.map(l=>[l.id,l]));

// ===== 24-week plan (Sun → Sat). Codes: lesson ids or special tasks. =====
const PHASES = {
  1:{n:"Learn", d:"Content foundations. Biochem first while you're in the class, then gen chem, P/S, physics and orgo."},
  2:{n:"Learn + apply", d:"Finish biology, start UWorld, and do a second pass on weak subjects."},
  3:{n:"Test and fix", d:"An AAMC full-length nearly every Saturday. Deep review on Sundays. UWorld and AAMC packs during the week."},
  4:{n:"Peak", d:"Fix the last weak spots, then taper so you walk in rested."}
};
const WEEKS = [
 {p:1,t:"Orientation + Biochem I: amino acids, proteins, enzymes",d:[["skl-start","SETUP"],["bc-aa"],["bc-protein"],["bc-enz"],["bc-enzreg"],["skl-cars"],["DIAG"]]},
 {p:1,t:"Biochem II: metabolism",d:[["RESET"],["bc-carb"],["bc-glyc"],["bc-tca"],["bc-etc"],["bc-lipid"],["bc-integ","bc-memb"]]},
 {p:1,t:"Biochem III: molecular biology and lab techniques",d:[["RESET"],["bc-dna"],["bc-txn"],["bc-tln"],["bc-genereg"],["bc-biotech"],["bc-lab","skl-math"]]},
 {p:1,t:"Gen Chem I: atoms, bonds, thermo, kinetics",note:"Thanksgiving on Thursday: flashcards only.",d:[["RESET"],["gc-atom"],["gc-period"],["gc-bond"],["HOL:Thanksgiving"],["gc-stoich"],["gc-thermo","gc-kin"]]},
 {p:1,t:"Gen Chem II: equilibrium, acids, solutions, electrochem",d:[["RESET"],["gc-eq"],["gc-acid"],["gc-buffer"],["gc-sol"],["gc-electro"],["gc-gas","MIXQ:GC"]]},
 {p:1,t:"Psych/Soc I (finals week, light load)",note:"I assumed your finals fall in these two weeks. The load is light: one P/S reading lesson per weekday plus flashcards. Protect your grades first. Anything you miss shows up in Catch-up on the Today tab.",d:[["RESET"],["ps-sense"],["ps-percept"],["ps-cog"],["ps-memory"],["ps-learn"],["LIGHT"]]},
 {p:1,t:"Psych/Soc II (finals week, light load)",note:"Still finals. Flashcards daily, keep it light.",d:[["RESET"],["ps-emotion"],["ps-motiv"],["ps-disorder"],["ps-identity"],["ps-socpsych"],["LIGHT"]]},
 {p:1,t:"Physics I: mechanics, fluids, thermo (winter break)",note:"Winter break: your biggest study weeks. Christmas Day is flashcards only.",d:[["RESET"],["phy-kin"],["phy-force"],["phy-energy"],["phy-fluid"],["HOL:Christmas"],["phy-thermo","phy-estat"]]},
 {p:1,t:"Physics II: electricity, waves, optics, nuclear",note:"New Year's Day is flashcards only.",d:[["RESET"],["phy-circ"],["phy-mag"],["phy-wave"],["phy-optics"],["HOL:New Year's Day"],["phy-nuc","MIXQ:PHY"]]},
 {p:1,t:"Organic chemistry + sociology",d:[["RESET"],["oc-name"],["oc-stereo"],["oc-mech"],["oc-carbonyl"],["oc-acid"],["oc-spec","ps-socstruct"]]},
 {p:2,t:"Biology I: cells, genetics, evolution, micro",note:"UWorld starts this week. Buy it so access runs through April 17.",d:[["RESET","UWSETUP"],["bio-cell"],["bio-divide"],["bio-gen"],["bio-evo"],["bio-micro"],["bio-embryo","ps-inequal"]]},
 {p:2,t:"Biology II: organ systems",d:[["RESET"],["bio-nerve"],["bio-endo"],["bio-cardio"],["bio-resp"],["bio-immune"],["bio-renal","bio-digest"]]},
 {p:2,t:"Biology III + research skills",note:"Buy the AAMC Official Prep bundle (or the parts you can afford) before Saturday. Question packs start now.",d:[["RESET"],["bio-musc"],["bio-repro"],["skl-stats"],["skl-design"],["PASS:weak"],["QP:Biology Question Pack Vol 1"]]},
 {p:2,t:"Second pass: every subject",d:[["RESET"],["PASS:BC"],["PASS:GC"],["PASS:PHY"],["PASS:OC"],["PASS:PS"],["QP:Chemistry Question Pack"]]},
 {p:3,t:"Practice ramp-up + first AAMC exam",d:[["RESET","skl-fl"],["QP:Physics Question Pack"],["QP:CARS Question Pack Vol 1"],["PASS:weak"],["QP:Biology Question Pack Vol 2"],["LIGHT"],["FL:AAMC Sample Test (unscored)"]]},
 {p:3,t:"Full-length #1",d:[["FLREV:Sample Test"],["PRAC"],["PRAC","QP:CARS Question Pack Vol 2"],["PRAC"],["PASS:weak"],["LIGHT"],["FL:AAMC Practice Exam 1"]]},
 {p:3,t:"Full-length #2",d:[["FLREV:Practice Exam 1"],["PRAC"],["PRAC"],["PASS:weak"],["PRAC"],["LIGHT"],["FL:AAMC Practice Exam 2"]]},
 {p:3,t:"Full-length #3",d:[["FLREV:Practice Exam 2"],["PRAC"],["PRAC"],["PASS:weak"],["PRAC"],["LIGHT"],["FL:AAMC Practice Exam 3"]]},
 {p:3,t:"Full-length #4",d:[["FLREV:Practice Exam 3"],["PRAC"],["PRAC"],["PASS:weak"],["PRAC"],["LIGHT"],["FL:AAMC Practice Exam 4"]]},
 {p:3,t:"Full-length #5",d:[["FLREV:Practice Exam 4"],["PRAC"],["PRAC"],["PASS:weak"],["PRAC"],["LIGHT"],["FL:AAMC Practice Exam 5"]]},
 {p:3,t:"Section Bank week (no full-length)",note:"A break from full-lengths. The Section Bank is the hardest AAMC material. Expect lower percentages; that's normal.",d:[["FLREV:Practice Exam 5"],["SB:Section Bank Vol 1: Bio/Biochem"],["SB:Section Bank Vol 1: Chem/Phys"],["SB:Section Bank Vol 1: Psych/Soc"],["PASS:weak"],["PRAC"],["SB:Section Bank Vol 1: mixed timed set"]]},
 {p:3,t:"Full-length #6 (last full-length)",d:[["RESET"],["SB:Section Bank Vol 2: Bio/Biochem"],["SB:Section Bank Vol 2: Chem/Phys"],["PRAC"],["PASS:weak"],["LIGHT"],["FL:AAMC Practice Exam 6"]]},
 {p:4,t:"Final fixes",d:[["FLREV:Practice Exam 6"],["PASS:weak"],["PRAC"],["PASS:weak"],["PRAC"],["REDO"],["SHEETS"]]},
 {p:4,t:"Taper and test day",note:"No new material this week. Sleep matters more than one more set of questions.",d:[["RESET"],["HY:Equations: physics and gen chem formulas + 1 timed CARS set"],["HY:Psych/Soc terms blitz + 1 timed CARS set"],["HY:Amino acids, enzymes and metabolism + 3 CARS passages"],["LOGI"],["REST"],["EXAM"]]}
];
