// ===== Kaplan chapters (5 science books) mapped to lessons =====
const BOOKS = {BC:"Biochemistry",BIO:"Biology",GC:"General Chemistry",OC:"Organic Chemistry",PM:"Physics and Math"};
const CHAPTERS = {
  BC:["Amino Acids, Peptides, and Proteins","Enzymes","Nonenzymatic Protein Function and Protein Analysis","Carbohydrate Structure and Function","Lipid Structure and Function","DNA and Biotechnology","RNA and the Genetic Code","Biological Membranes","Carbohydrate Metabolism I","Carbohydrate Metabolism II","Lipid and Amino Acid Metabolism","Bioenergetics and Regulation of Metabolism"],
  BIO:["The Cell","Reproduction","Embryogenesis and Development","The Nervous System","The Endocrine System","The Respiratory System","The Cardiovascular System","The Immune System","The Digestive System","Homeostasis","The Musculoskeletal System","Genetics and Evolution"],
  GC:["Atomic Structure","The Periodic Table","Bonding and Chemical Interactions","Compounds and Stoichiometry","Chemical Kinetics","Equilibrium","Thermochemistry","The Gas Phase","Solutions","Acids and Bases","Oxidation-Reduction Reactions","Electrochemistry"],
  OC:["Nomenclature","Isomers","Bonding","Analyzing Organic Reactions","Alcohols","Aldehydes and Ketones I","Aldehydes and Ketones II","Carboxylic Acids","Carboxylic Acid Derivatives","Nitrogen- and Phosphorus-Containing Compounds","Spectroscopy","Separations and Purifications"],
  PM:["Kinematics and Dynamics","Work and Energy","Thermodynamics","Fluids","Electrostatics and Magnetism","Circuits","Waves and Sound","Light and Optics","Atomic and Nuclear Phenomena","Mathematics","Design and Execution of Research","Data-Based and Statistical Reasoning"]
};
const KAP = {
  "bc-aa":"BC1","bc-protein":"BC1 BC3","bc-enz":"BC2","bc-enzreg":"BC2","bc-carb":"BC4","bc-glyc":"BC9","bc-tca":"BC10","bc-etc":"BC10","bc-lipid":"BC5 BC11","bc-integ":"BC11 BC12","bc-memb":"BC8","bc-dna":"BC6","bc-txn":"BC7","bc-tln":"BC7","bc-genereg":"BC7","bc-biotech":"BC6","bc-lab":"BC3",
  "gc-atom":"GC1","gc-period":"GC2","gc-bond":"GC3","gc-stoich":"GC4","gc-thermo":"GC7","gc-kin":"GC5","gc-eq":"GC6","gc-acid":"GC10","gc-buffer":"GC10","gc-sol":"GC9","gc-electro":"GC11 GC12","gc-gas":"GC8",
  "oc-name":"OC1","oc-stereo":"OC2","oc-mech":"OC3 OC4","oc-carbonyl":"OC5 OC6 OC7","oc-acid":"OC8 OC9 OC10","oc-spec":"OC11 OC12",
  "phy-kin":"PM1","phy-force":"PM1","phy-energy":"PM2","phy-fluid":"PM4","phy-thermo":"PM3","phy-estat":"PM5","phy-mag":"PM5","phy-circ":"PM6","phy-wave":"PM7","phy-optics":"PM8","phy-nuc":"PM9","skl-math":"PM10","skl-design":"PM11","skl-stats":"PM12",
  "bio-cell":"BIO1","bio-micro":"BIO1","bio-divide":"BIO2","bio-repro":"BIO2","bio-embryo":"BIO3","bio-nerve":"BIO4","bio-endo":"BIO5","bio-resp":"BIO6","bio-cardio":"BIO7","bio-immune":"BIO8","bio-digest":"BIO9","bio-renal":"BIO10","bio-musc":"BIO11","bio-gen":"BIO12","bio-evo":"BIO12"
};
const chapters = id => (KAP[id]||"").split(" ").filter(Boolean).map(c=>{ const [,b,n]=c.match(/^([A-Z]+)(\d+)$/); return {b,n:+n,t:CHAPTERS[b][n-1]}; });
// ===== Page numbers (as a PDF viewer counts them) in the two free note sets =====
const SHEET_BASE = {GC:3,OC:15,BIO:27,BC:39,PM:63}; // review sheets: one page per Kaplan chapter
const PS_SHEETS = {"ps-sense":"53","ps-percept":"53, 55","ps-cog":"55","ps-memory":"54","ps-learn":"54","ps-emotion":"56","ps-motiv":"56-57","ps-disorder":"58","ps-identity":"57","ps-socpsych":"59-61","ps-socstruct":"62","ps-inequal":"62-63"};
const PS_NOTES = {"ps-sense":"9-36","ps-percept":"39-59","ps-memory":"60-72","ps-cog":"73-90","ps-emotion":"91-105","ps-motiv":"137-156","ps-disorder":"156-175","ps-socpsych":"176-196, 222-250","ps-learn":"197-211","ps-identity":"212-221","ps-socstruct":"250-270, 296-302","ps-inequal":"271-295, from 303"};
function notesText(id){
  const sheets = chapters(id).map(x=>SHEET_BASE[x.b]+x.n).join(", ") || PS_SHEETS[id];
  return [sheets?`Review sheets p. ${sheets}`:"", PS_NOTES[id]?`Khan notes p. ${PS_NOTES[id]}`:""].filter(Boolean).join(" · ");
}
function readText(id){
  const c=chapters(id);
  if(c.length) return "Kaplan "+c.map(x=>`${BOOKS[x.b]} ch ${x.n}`).join(" + ");
  return LESSON[id].s==="PS" ? "Khan Academy Psych/Soc videos" : "The notes here";
}

// ===== AAMC content outline (What's on the MCAT Exam?) =====
const AAMC_PDF = "https://students-residents.aamc.org/prepare-mcat-exam/whats-mcat-exam-pdf-outline";
const DIAG_FC = {1:0,2:27,3:27,4:55,5:33,6:56,7:50,8:38,9:75,10:100};
const OUTLINE = [
  ["1A","Proteins and amino acids","bc-aa bc-protein bc-enz bc-enzreg bc-lab"],
  ["1B","From gene to protein","bc-dna bc-txn bc-tln bc-genereg bc-biotech"],
  ["1C","Heredity and genetic diversity","bio-gen bio-evo bio-divide"],
  ["1D","Bioenergetics and fuel metabolism","bc-carb bc-glyc bc-tca bc-etc bc-lipid bc-integ"],
  ["2A","Molecules, cells and organelles","bio-cell bc-memb"],
  ["2B","Prokaryotes and viruses","bio-micro"],
  ["2C","Cell division, differentiation and specialization","bio-divide bio-embryo"],
  ["3A","Nervous and endocrine systems","bio-nerve bio-endo"],
  ["3B","Other major organ systems","bio-cardio bio-resp bio-immune bio-renal bio-digest bio-musc bio-repro"],
  ["4A","Motion, forces, work and energy","phy-kin phy-force phy-energy"],
  ["4B","Fluids, circulation and gas exchange","phy-fluid gc-gas"],
  ["4C","Electrochemistry and circuits","phy-estat phy-circ phy-mag gc-electro"],
  ["4D","Light and sound","phy-wave phy-optics"],
  ["4E","Atoms, nuclear decay and electronic structure","phy-nuc gc-atom gc-period"],
  ["5A","Water and solutions","gc-acid gc-buffer gc-sol"],
  ["5B","Molecules and intermolecular interactions","gc-bond oc-stereo"],
  ["5C","Separation and purification","oc-spec bc-lab"],
  ["5D","Biologically relevant molecules","oc-name oc-mech oc-carbonyl oc-acid bc-lipid bc-carb"],
  ["5E","Chemical thermodynamics and kinetics","gc-thermo gc-kin gc-eq gc-stoich phy-thermo"],
  ["6A","Sensing the environment","ps-sense"],
  ["6B","Making sense of the environment","ps-percept ps-cog ps-memory"],
  ["6C","Responding to the world","ps-emotion"],
  ["7A","Individual influences on behavior","ps-motiv ps-disorder"],
  ["7B","Social processes and behavior","ps-socpsych"],
  ["7C","Attitude and behavior change","ps-learn ps-motiv"],
  ["8A","Self-identity","ps-identity"],
  ["8B","Social thinking","ps-socpsych"],
  ["8C","Social interactions","ps-socpsych ps-socstruct"],
  ["9A","Understanding social structure","ps-socstruct"],
  ["9B","Demographics","ps-inequal"],
  ["10A","Social inequality","ps-inequal"]
];
