export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic: 'S-block' | 'P-block';
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "Which of the following elements belongs to the s-block of the periodic table?",
    options: {
      A: "Carbon",
      B: "Sodium",
      C: "Chlorine", 
      D: "Iron"
    },
    correct: "B",
    explanation: "Sodium is an alkali metal in Group 1, which belongs to the s-block.",
    topic: "S-block"
  },
  {
    id: "q2",
    question: "What is the electronic configuration of Lithium (Li)?",
    options: {
      A: "1s² 2s¹",
      B: "1s² 2s²",
      C: "1s² 2p¹",
      D: "1s² 2s² 2p¹"
    },
    correct: "A",
    explanation: "Lithium has 3 electrons: 2 in 1s orbital and 1 in 2s orbital.",
    topic: "S-block"
  },
  {
    id: "q3",
    question: "Which alkaline earth metal has the highest ionization energy?",
    options: {
      A: "Beryllium",
      B: "Magnesium", 
      C: "Calcium",
      D: "Barium"
    },
    correct: "A",
    explanation: "Beryllium has the highest ionization energy among alkaline earth metals due to its small atomic size.",
    topic: "S-block"
  },
  {
    id: "q4",
    question: "Which of the following is NOT a characteristic of alkali metals?",
    options: {
      A: "Low ionization energy",
      B: "High electronegativity",
      C: "Metallic lustre",
      D: "Good electrical conductivity"
    },
    correct: "B",
    explanation: "Alkali metals have low electronegativity, not high electronegativity.",
    topic: "S-block"
  },
  {
    id: "q5",
    question: "The flame color of potassium is:",
    options: {
      A: "Crimson red",
      B: "Golden yellow",
      C: "Lilac",
      D: "Brick red"
    },
    correct: "C",
    explanation: "Potassium gives a lilac or violet flame color in flame tests.",
    topic: "S-block"
  },
  {
    id: "q6",
    question: "Which p-block element has the electronic configuration [Ne] 3s² 3p¹?",
    options: {
      A: "Silicon",
      B: "Phosphorus",
      C: "Aluminum",
      D: "Sulfur"
    },
    correct: "C",
    explanation: "Aluminum has 13 electrons with configuration [Ne] 3s² 3p¹.",
    topic: "P-block"
  },
  {
    id: "q7",
    question: "Which of the following halogens is the most reactive?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "A",
    explanation: "Fluorine is the most reactive halogen due to its small size and high electronegativity.",
    topic: "P-block"
  },
  {
    id: "q8",
    question: "The trend of atomic radius in alkaline earth metals is:",
    options: {
      A: "Increases down the group",
      B: "Decreases down the group",
      C: "Remains constant",
      D: "First increases then decreases"
    },
    correct: "A",
    explanation: "Atomic radius increases down the group due to addition of new electron shells.",
    topic: "S-block"
  },
  {
    id: "q9",
    question: "Which noble gas has the highest boiling point?",
    options: {
      A: "Helium",
      B: "Neon",
      C: "Argon",
      D: "Radon"
    },
    correct: "D",
    explanation: "Radon has the highest boiling point among noble gases due to stronger van der Waals forces.",
    topic: "P-block"
  },
  {
    id: "q10",
    question: "The diagonal relationship exists between:",
    options: {
      A: "Li and Mg",
      B: "Na and Ca",
      C: "K and Sr",
      D: "Rb and Ba"
    },
    correct: "A",
    explanation: "Lithium and Magnesium show diagonal relationship due to similar charge density.",
    topic: "S-block"
  },
  {
    id: "q11",
    question: "Which of the following compounds is formed when calcium burns in air?",
    options: {
      A: "CaO only",
      B: "Ca(OH)₂ only",
      C: "CaO and Ca₃N₂",
      D: "CaCO₃ only"
    },
    correct: "C",
    explanation: "Calcium forms both calcium oxide (CaO) and calcium nitride (Ca₃N₂) when burned in air.",
    topic: "S-block"
  },
  {
    id: "q12",
    question: "The atomic number of the first element in p-block is:",
    options: {
      A: "3",
      B: "5",
      C: "6",
      D: "7"
    },
    correct: "B",
    explanation: "Boron (atomic number 5) is the first element in the p-block.",
    topic: "P-block"
  },
  {
    id: "q13",
    question: "Which alkali metal does not react with water?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "None of the above"
    },
    correct: "D",
    explanation: "All alkali metals react with water, though the reactivity increases down the group.",
    topic: "S-block"
  },
  {
    id: "q14",
    question: "The allotrope of carbon that conducts electricity is:",
    options: {
      A: "Diamond",
      B: "Graphite",
      C: "Fullerene",
      D: "Both B and C"
    },
    correct: "D",
    explanation: "Both graphite and fullerene conduct electricity due to delocalized electrons.",
    topic: "P-block"
  },
  {
    id: "q15",
    question: "Which alkaline earth metal hydroxide is most soluble in water?",
    options: {
      A: "Mg(OH)₂",
      B: "Ca(OH)₂",
      C: "Sr(OH)₂",
      D: "Ba(OH)₂"
    },
    correct: "D",
    explanation: "Ba(OH)₂ is the most soluble alkaline earth metal hydroxide in water.",
    topic: "S-block"
  },
  {
    id: "q16",
    question: "Which element shows maximum covalency in its compounds?",
    options: {
      A: "Carbon",
      B: "Silicon",
      C: "Sulfur",
      D: "Phosphorus"
    },
    correct: "C",
    explanation: "Sulfur can show a maximum covalency of 6 due to vacant d-orbitals.",
    topic: "P-block"
  },
  {
    id: "q17",
    question: "The metallic character in alkali metals:",
    options: {
      A: "Increases down the group",
      B: "Decreases down the group",
      C: "Remains constant",
      D: "Shows no definite trend"
    },
    correct: "A",
    explanation: "Metallic character increases down the group due to decreasing ionization energy.",
    topic: "S-block"
  },
  {
    id: "q18",
    question: "Which halogen exists as a liquid at room temperature?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "C",
    explanation: "Bromine is the only halogen that exists as a liquid at room temperature.",
    topic: "P-block"
  },
  {
    id: "q19",
    question: "The solubility of alkaline earth metal sulfates:",
    options: {
      A: "Increases down the group",
      B: "Decreases down the group", 
      C: "Remains constant",
      D: "First increases then decreases"
    },
    correct: "B",
    explanation: "The solubility of alkaline earth metal sulfates decreases down the group.",
    topic: "S-block"
  },
  {
    id: "q20",
    question: "Which inert gas compound was first prepared?",
    options: {
      A: "XeF₂",
      B: "XeF₄",
      C: "XeF₆",
      D: "XePtF₆"
    },
    correct: "D",
    explanation: "XePtF₆ was the first noble gas compound prepared by Neil Bartlett.",
    topic: "P-block"
  },
  {
    id: "q21",
    question: "Which alkali metal has the highest density?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium has the highest density among alkali metals despite having the largest atomic radius.",
    topic: "S-block"
  },
  {
    id: "q22",
    question: "The oxidation state of nitrogen in HNO₃ is:",
    options: {
      A: "+3",
      B: "+4",
      C: "+5",
      D: "+6"
    },
    correct: "C",
    explanation: "In HNO₃, nitrogen has an oxidation state of +5.",
    topic: "P-block"
  },
  {
    id: "q23",
    question: "Which alkaline earth metal does not give a flame color?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Strontium"
    },
    correct: "B",
    explanation: "Magnesium does not give a characteristic flame color.",
    topic: "S-block"
  },
  {
    id: "q24",
    question: "The hybridization of boron in BF₃ is:",
    options: {
      A: "sp",
      B: "sp²",
      C: "sp³",
      D: "sp³d"
    },
    correct: "B",
    explanation: "Boron in BF₃ is sp² hybridized with trigonal planar geometry.",
    topic: "P-block"
  },
  {
    id: "q25",
    question: "Which alkali metal is stored under kerosene?",
    options: {
      A: "Lithium only",
      B: "Sodium only",
      C: "Potassium only",
      D: "Sodium and Potassium"
    },
    correct: "D",
    explanation: "Both sodium and potassium are stored under kerosene to prevent reaction with air and moisture.",
    topic: "S-block"
  },
  {
    id: "q26",
    question: "Which of the following has the maximum bond angle?",
    options: {
      A: "NH₃",
      B: "H₂O",
      C: "CH₄",
      D: "H₂S"
    },
    correct: "C",
    explanation: "CH₄ has the maximum bond angle of 109.5° due to tetrahedral geometry.",
    topic: "P-block"
  },
  {
    id: "q27",
    question: "The thermal stability of alkaline earth metal carbonates:",
    options: {
      A: "Increases down the group",
      B: "Decreases down the group",
      C: "Remains constant",
      D: "Shows irregular trend"
    },
    correct: "A",
    explanation: "Thermal stability of alkaline earth metal carbonates increases down the group.",
    topic: "S-block"
  },
  {
    id: "q28",
    question: "Which element can form the maximum number of bonds?",
    options: {
      A: "Carbon",
      B: "Silicon",
      C: "Nitrogen",
      D: "Oxygen"
    },
    correct: "A",
    explanation: "Carbon can form four covalent bonds due to its tetravalency.",
    topic: "P-block"
  },
  {
    id: "q29",
    question: "The hardest alkali metal is:",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "A",
    explanation: "Lithium is the hardest alkali metal due to its small atomic size.",
    topic: "S-block"
  },
  {
    id: "q30",
    question: "Which gas is evolved when zinc reacts with dilute HCl?",
    options: {
      A: "Oxygen",
      B: "Hydrogen",
      C: "Chlorine",
      D: "Nitrogen"
    },
    correct: "B",
    explanation: "Hydrogen gas is evolved when zinc reacts with dilute HCl.",
    topic: "P-block"
  },
  {
    id: "q31",
    question: "Which alkali metal has the lowest melting point?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium has the lowest melting point among alkali metals.",
    topic: "S-block"
  },
  {
    id: "q32",
    question: "The shape of ammonia molecule is:",
    options: {
      A: "Linear",
      B: "Trigonal planar",
      C: "Pyramidal",
      D: "Tetrahedral"
    },
    correct: "C",
    explanation: "Ammonia has a pyramidal shape due to the presence of a lone pair on nitrogen.",
    topic: "P-block"
  },
  {
    id: "q33",
    question: "Which alkaline earth metal is radioactive?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Radium"
    },
    correct: "D",
    explanation: "Radium is radioactive among the alkaline earth metals.",
    topic: "S-block"
  },
  {
    id: "q34",
    question: "The most abundant element in the Earth's crust is:",
    options: {
      A: "Silicon",
      B: "Aluminum",
      C: "Oxygen",
      D: "Iron"
    },
    correct: "C",
    explanation: "Oxygen is the most abundant element in the Earth's crust.",
    topic: "P-block"
  },
  {
    id: "q35",
    question: "Which alkali metal forms peroxide when heated in excess oxygen?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "All of the above"
    },
    correct: "B",
    explanation: "Sodium forms peroxide (Na₂O₂) when heated in excess oxygen.",
    topic: "S-block"
  },
  {
    id: "q36",
    question: "The electronic configuration of chloride ion (Cl⁻) is:",
    options: {
      A: "[Ne] 3s² 3p⁵",
      B: "[Ne] 3s² 3p⁶",
      C: "[Ar]",
      D: "Both B and C"
    },
    correct: "D",
    explanation: "Cl⁻ has the configuration [Ne] 3s² 3p⁶ which is also [Ar].",
    topic: "P-block"
  },
  {
    id: "q37",
    question: "The alkaline earth metal with the highest first ionization energy is:",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Strontium"
    },
    correct: "A",
    explanation: "Beryllium has the highest first ionization energy among alkaline earth metals.",
    topic: "S-block"
  },
  {
    id: "q38",
    question: "Which of the following is an amphoteric oxide?",
    options: {
      A: "Al₂O₃",
      B: "SiO₂",
      C: "P₂O₅",
      D: "SO₃"
    },
    correct: "A",
    explanation: "Al₂O₃ (aluminum oxide) is amphoteric, reacting with both acids and bases.",
    topic: "P-block"
  },
  {
    id: "q39",
    question: "Which alkali metal hydroxide is least soluble in water?",
    options: {
      A: "LiOH",
      B: "NaOH",
      C: "KOH",
      D: "RbOH"
    },
    correct: "A",
    explanation: "LiOH is the least soluble alkali metal hydroxide in water.",
    topic: "S-block"
  },
  {
    id: "q40",
    question: "The bond angle in water molecule is:",
    options: {
      A: "104.5°",
      B: "107°",
      C: "109.5°",
      D: "120°"
    },
    correct: "A",
    explanation: "The bond angle in water molecule is 104.5° due to bent geometry.",
    topic: "P-block"
  },
  {
    id: "q41",
    question: "Which element shows anomalous behavior in alkali metals?",
    options: {
      A: "Sodium",
      B: "Potassium",
      C: "Lithium",
      D: "Cesium"
    },
    correct: "C",
    explanation: "Lithium shows anomalous behavior due to its small size and high charge density.",
    topic: "S-block"
  },
  {
    id: "q42",
    question: "Which halogen acid is the strongest?",
    options: {
      A: "HF",
      B: "HCl",
      C: "HBr",
      D: "HI"
    },
    correct: "D",
    explanation: "HI is the strongest halogen acid due to the weakest H-I bond.",
    topic: "P-block"
  },
  {
    id: "q43",
    question: "The color of lithium flame is:",
    options: {
      A: "Golden yellow",
      B: "Crimson red",
      C: "Green",
      D: "Blue"
    },
    correct: "B",
    explanation: "Lithium gives a crimson red flame color.",
    topic: "S-block"
  },
  {
    id: "q44",
    question: "Which of the following is the most electronegative element?",
    options: {
      A: "Nitrogen",
      B: "Oxygen",
      C: "Fluorine",
      D: "Chlorine"
    },
    correct: "C",
    explanation: "Fluorine is the most electronegative element in the periodic table.",
    topic: "P-block"
  },
  {
    id: "q45",
    question: "Which alkaline earth metal does not form bicarbonate?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Both A and B"
    },
    correct: "D",
    explanation: "Both beryllium and magnesium do not form bicarbonates.",
    topic: "S-block"
  },
  {
    id: "q46",
    question: "The least dense halogen is:",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "A",
    explanation: "Fluorine is the least dense halogen.",
    topic: "P-block"
  },
  {
    id: "q47",
    question: "Which alkali metal is used in photoelectric cells?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium is used in photoelectric cells due to its low ionization energy.",
    topic: "S-block"
  },
  {
    id: "q48",
    question: "The oxidation state of phosphorus in H₃PO₄ is:",
    options: {
      A: "+3",
      B: "+4",
      C: "+5",
      D: "+6"
    },
    correct: "C",
    explanation: "In H₃PO₄, phosphorus has an oxidation state of +5.",
    topic: "P-block"
  },
  {
    id: "q49",
    question: "Which alkaline earth metal sulfate is insoluble in water?",
    options: {
      A: "MgSO₄",
      B: "CaSO₄",
      C: "SrSO₄",
      D: "BaSO₄"
    },
    correct: "D",
    explanation: "BaSO₄ (barium sulfate) is insoluble in water.",
    topic: "S-block"
  },
  {
    id: "q50",
    question: "Which noble gas has the lowest boiling point?",
    options: {
      A: "Helium",
      B: "Neon",
      C: "Argon",
      D: "Krypton"
    },
    correct: "A",
    explanation: "Helium has the lowest boiling point among noble gases.",
    topic: "P-block"
  },
  {
    id: "q51",
    question: "The reducing power of alkali metals:",
    options: {
      A: "Increases down the group",
      B: "Decreases down the group",
      C: "Remains constant",
      D: "First increases then decreases"
    },
    correct: "A",
    explanation: "The reducing power of alkali metals increases down the group.",
    topic: "S-block"
  },
  {
    id: "q52",
    question: "Which element forms the most stable oxide?",
    options: {
      A: "Carbon",
      B: "Silicon",
      C: "Germanium",
      D: "Lead"
    },
    correct: "B",
    explanation: "Silicon forms the most stable oxide (SiO₂) among group 14 elements.",
    topic: "P-block"
  },
  {
    id: "q53",
    question: "Which alkali metal carbonate decomposes on heating?",
    options: {
      A: "Li₂CO₃",
      B: "Na₂CO₃",
      C: "K₂CO₃",
      D: "Cs₂CO₃"
    },
    correct: "A",
    explanation: "Li₂CO₃ decomposes on heating due to the small size of Li⁺ ion.",
    topic: "S-block"
  },
  {
    id: "q54",
    question: "The bond length of halogen molecules increases in the order:",
    options: {
      A: "F₂ < Cl₂ < Br₂ < I₂",
      B: "I₂ < Br₂ < Cl₂ < F₂",
      C: "Cl₂ < F₂ < Br₂ < I₂",
      D: "Br₂ < I₂ < Cl₂ < F₂"
    },
    correct: "A",
    explanation: "Bond length increases with atomic size: F₂ < Cl₂ < Br₂ < I₂.",
    topic: "P-block"
  },
  {
    id: "q55",
    question: "Which alkaline earth metal has the highest lattice energy for its oxide?",
    options: {
      A: "BeO",
      B: "MgO",
      C: "CaO",
      D: "BaO"
    },
    correct: "A",
    explanation: "BeO has the highest lattice energy due to small size of Be²⁺ ion.",
    topic: "S-block"
  },
  {
    id: "q56",
    question: "Which of the following is a greenhouse gas?",
    options: {
      A: "CO",
      B: "CO₂",
      C: "SO₂",
      D: "NO"
    },
    correct: "B",
    explanation: "CO₂ (carbon dioxide) is a major greenhouse gas.",
    topic: "P-block"
  },
  {
    id: "q57",
    question: "The most abundant alkali metal in seawater is:",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "B",
    explanation: "Sodium is the most abundant alkali metal in seawater.",
    topic: "S-block"
  },
  {
    id: "q58",
    question: "Which halogen shows only -1 oxidation state?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "A",
    explanation: "Fluorine shows only -1 oxidation state due to its highest electronegativity.",
    topic: "P-block"
  },
  {
    id: "q59",
    question: "Which alkaline earth metal nitrate does not decompose on heating?",
    options: {
      A: "Mg(NO₃)₂",
      B: "Ca(NO₃)₂",
      C: "Sr(NO₃)₂",
      D: "None of the above"
    },
    correct: "D",
    explanation: "All alkaline earth metal nitrates decompose on heating.",
    topic: "S-block"
  },
  {
    id: "q60",
    question: "The most abundant gas in the atmosphere is:",
    options: {
      A: "Oxygen",
      B: "Nitrogen",
      C: "Carbon dioxide",
      D: "Argon"
    },
    correct: "B",
    explanation: "Nitrogen makes up about 78% of the atmosphere.",
    topic: "P-block"
  },
  {
    id: "q61",
    question: "Which alkali metal is used in atomic clocks?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium is used in atomic clocks due to its precise atomic transitions.",
    topic: "S-block"
  },
  {
    id: "q62",
    question: "The bond angle in methane is:",
    options: {
      A: "90°",
      B: "104.5°",
      C: "109.5°",
      D: "120°"
    },
    correct: "C",
    explanation: "Methane has a tetrahedral geometry with bond angles of 109.5°.",
    topic: "P-block"
  },
  {
    id: "q63",
    question: "Which alkaline earth metal forms the most basic hydroxide?",
    options: {
      A: "Be(OH)₂",
      B: "Mg(OH)₂",
      C: "Ca(OH)₂",
      D: "Ba(OH)₂"
    },
    correct: "D",
    explanation: "Ba(OH)₂ is the most basic among alkaline earth metal hydroxides.",
    topic: "S-block"
  },
  {
    id: "q64",
    question: "Which element can form both ionic and covalent bonds?",
    options: {
      A: "Carbon",
      B: "Silicon",
      C: "Aluminum",
      D: "All of the above"
    },
    correct: "D",
    explanation: "All these elements can form both ionic and covalent bonds depending on conditions.",
    topic: "P-block"
  },
  {
    id: "q65",
    question: "The nitride of which alkali metal is most stable?",
    options: {
      A: "Li₃N",
      B: "Na₃N",
      C: "K₃N",
      D: "Rb₃N"
    },
    correct: "A",
    explanation: "Li₃N is the most stable alkali metal nitride.",
    topic: "S-block"
  },
  {
    id: "q66",
    question: "Which of the following is a Lewis acid?",
    options: {
      A: "NH₃",
      B: "BF₃",
      C: "H₂O",
      D: "OH⁻"
    },
    correct: "B",
    explanation: "BF₃ is a Lewis acid as it can accept electron pairs.",
    topic: "P-block"
  },
  {
    id: "q67",
    question: "Which alkaline earth metal is used in fireworks to produce red color?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Strontium"
    },
    correct: "D",
    explanation: "Strontium produces red color in fireworks.",
    topic: "S-block"
  },
  {
    id: "q68",
    question: "The molecular geometry of PCl₅ is:",
    options: {
      A: "Tetrahedral",
      B: "Trigonal bipyramidal",
      C: "Octahedral",
      D: "Square pyramidal"
    },
    correct: "B",
    explanation: "PCl₅ has trigonal bipyramidal geometry with sp³d hybridization.",
    topic: "P-block"
  },
  {
    id: "q69",
    question: "Which alkali metal has the highest hydration energy?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "A",
    explanation: "Lithium has the highest hydration energy due to its small ionic size.",
    topic: "S-block"
  },
  {
    id: "q70",
    question: "Which halogen can displace all other halogens from their compounds?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "A",
    explanation: "Fluorine can displace all other halogens due to its highest reactivity.",
    topic: "P-block"
  },
  {
    id: "q71",
    question: "The lightest alkaline earth metal is:",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Strontium"
    },
    correct: "A",
    explanation: "Beryllium is the lightest alkaline earth metal.",
    topic: "S-block"
  },
  {
    id: "q72",
    question: "Which oxide of nitrogen is known as laughing gas?",
    options: {
      A: "NO",
      B: "NO₂",
      C: "N₂O",
      D: "N₂O₅"
    },
    correct: "C",
    explanation: "N₂O (nitrous oxide) is known as laughing gas.",
    topic: "P-block"
  },
  {
    id: "q73",
    question: "Which alkali metal forms superoxide when heated in excess oxygen?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "C",
    explanation: "Potassium forms superoxide (KO₂) when heated in excess oxygen.",
    topic: "S-block"
  },
  {
    id: "q74",
    question: "The most stable halide of carbon is:",
    options: {
      A: "CF₄",
      B: "CCl₄",
      C: "CBr₄",
      D: "CI₄"
    },
    correct: "A",
    explanation: "CF₄ is the most stable carbon halide due to strong C-F bonds.",
    topic: "P-block"
  },
  {
    id: "q75",
    question: "Which alkaline earth metal has the smallest atomic radius?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Strontium"
    },
    correct: "A",
    explanation: "Beryllium has the smallest atomic radius among alkaline earth metals.",
    topic: "S-block"
  },
  {
    id: "q76",
    question: "Which of the following is an interhalogen compound?",
    options: {
      A: "HCl",
      B: "ClF₃",
      C: "NaCl",
      D: "CaF₂"
    },
    correct: "B",
    explanation: "ClF₃ is an interhalogen compound formed between two different halogens.",
    topic: "P-block"
  },
  {
    id: "q77",
    question: "The most electropositive element among alkali metals is:",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium is the most electropositive alkali metal.",
    topic: "S-block"
  },
  {
    id: "q78",
    question: "Which noble gas is used in gas-filled electric bulbs?",
    options: {
      A: "Helium",
      B: "Neon",
      C: "Argon",
      D: "Krypton"
    },
    correct: "C",
    explanation: "Argon is used in gas-filled electric bulbs to prevent oxidation of the filament.",
    topic: "P-block"
  },
  {
    id: "q79",
    question: "Which alkaline earth metal chloride is most soluble in water?",
    options: {
      A: "BeCl₂",
      B: "MgCl₂",
      C: "CaCl₂",
      D: "BaCl₂"
    },
    correct: "A",
    explanation: "BeCl₂ is most soluble in water due to its covalent nature.",
    topic: "S-block"
  },
  {
    id: "q80",
    question: "The oxidation state of sulfur in H₂SO₄ is:",
    options: {
      A: "+4",
      B: "+5",
      C: "+6",
      D: "+7"
    },
    correct: "C",
    explanation: "In H₂SO₄, sulfur has an oxidation state of +6.",
    topic: "P-block"
  },
  {
    id: "q81",
    question: "Which alkali metal has the highest electrical conductivity?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "D",
    explanation: "Cesium has the highest electrical conductivity among alkali metals.",
    topic: "S-block"
  },
  {
    id: "q82",
    question: "Which element shows inert pair effect most prominently?",
    options: {
      A: "Aluminum",
      B: "Gallium",
      C: "Indium",
      D: "Thallium"
    },
    correct: "D",
    explanation: "Thallium shows the inert pair effect most prominently in group 13.",
    topic: "P-block"
  },
  {
    id: "q83",
    question: "The correct order of increasing basicity of alkaline earth metal oxides is:",
    options: {
      A: "BeO < MgO < CaO < BaO",
      B: "BaO < CaO < MgO < BeO",
      C: "MgO < BeO < CaO < BaO",
      D: "CaO < BaO < BeO < MgO"
    },
    correct: "A",
    explanation: "Basicity increases down the group: BeO < MgO < CaO < BaO.",
    topic: "S-block"
  },
  {
    id: "q84",
    question: "Which halogen has the highest electron affinity?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "B",
    explanation: "Chlorine has the highest electron affinity among halogens.",
    topic: "P-block"
  },
  {
    id: "q85",
    question: "Which alkali metal is used in the manufacture of glass?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "B",
    explanation: "Sodium is used in the manufacture of glass in the form of sodium carbonate.",
    topic: "S-block"
  },
  {
    id: "q86",
    question: "The molecular formula of heavy water is:",
    options: {
      A: "H₂O",
      B: "D₂O",
      C: "T₂O",
      D: "HDO"
    },
    correct: "B",
    explanation: "Heavy water has the formula D₂O where D is deuterium.",
    topic: "P-block"
  },
  {
    id: "q87",
    question: "Which alkaline earth metal is used in alloys for aircraft construction?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Both A and B"
    },
    correct: "D",
    explanation: "Both beryllium and magnesium are used in aircraft alloys due to their light weight.",
    topic: "S-block"
  },
  {
    id: "q88",
    question: "Which gas is produced when zinc granules react with dilute H₂SO₄?",
    options: {
      A: "SO₂",
      B: "H₂S",
      C: "H₂",
      D: "O₂"
    },
    correct: "C",
    explanation: "Hydrogen gas is produced when zinc reacts with dilute H₂SO₄.",
    topic: "P-block"
  },
  {
    id: "q89",
    question: "The most abundant alkali metal in the Earth's crust is:",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "B",
    explanation: "Sodium is the most abundant alkali metal in the Earth's crust.",
    topic: "S-block"
  },
  {
    id: "q90",
    question: "Which element has the maximum number of allotropes?",
    options: {
      A: "Carbon",
      B: "Sulfur",
      C: "Phosphorus",
      D: "Silicon"
    },
    correct: "A",
    explanation: "Carbon has the maximum number of allotropes including diamond, graphite, fullerene, etc.",
    topic: "P-block"
  },
  {
    id: "q91",
    question: "Which alkali metal hydroxide is amphoteric?",
    options: {
      A: "LiOH",
      B: "NaOH",
      C: "KOH",
      D: "None of the above"
    },
    correct: "D",
    explanation: "None of the alkali metal hydroxides are amphoteric; they are all basic.",
    topic: "S-block"
  },
  {
    id: "q92",
    question: "The shape of SF₆ molecule is:",
    options: {
      A: "Tetrahedral",
      B: "Trigonal bipyramidal",
      C: "Octahedral",
      D: "Square planar"
    },
    correct: "C",
    explanation: "SF₆ has octahedral geometry with sp³d² hybridization.",
    topic: "P-block"
  },
  {
    id: "q93",
    question: "Which alkaline earth metal has the highest melting point?",
    options: {
      A: "Beryllium",
      B: "Magnesium",
      C: "Calcium",
      D: "Barium"
    },
    correct: "A",
    explanation: "Beryllium has the highest melting point among alkaline earth metals.",
    topic: "S-block"
  },
  {
    id: "q94",
    question: "Which of the following is used as a refrigerant?",
    options: {
      A: "NH₃",
      B: "SO₂",
      C: "CCl₂F₂",
      D: "All of the above"
    },
    correct: "D",
    explanation: "All of these compounds have been used as refrigerants at different times.",
    topic: "P-block"
  },
  {
    id: "q95",
    question: "The alkali metal that does not form alum is:",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Rubidium"
    },
    correct: "A",
    explanation: "Lithium does not form alum due to its small ionic size.",
    topic: "S-block"
  },
  {
    id: "q96",
    question: "Which halogen is used in water purification?",
    options: {
      A: "Fluorine",
      B: "Chlorine",
      C: "Bromine",
      D: "Iodine"
    },
    correct: "B",
    explanation: "Chlorine is widely used in water purification due to its disinfectant properties.",
    topic: "P-block"
  },
  {
    id: "q97",
    question: "Which alkaline earth metal fluoride is most soluble in water?",
    options: {
      A: "BeF₂",
      B: "MgF₂",
      C: "CaF₂",
      D: "BaF₂"
    },
    correct: "A",
    explanation: "BeF₂ is most soluble in water due to its high hydration energy.",
    topic: "S-block"
  },
  {
    id: "q98",
    question: "The bond order of O₂ molecule is:",
    options: {
      A: "1",
      B: "1.5",
      C: "2",
      D: "2.5"
    },
    correct: "C",
    explanation: "O₂ has a bond order of 2 according to molecular orbital theory.",
    topic: "P-block"
  },
  {
    id: "q99",
    question: "Which alkali metal is used in nuclear reactors?",
    options: {
      A: "Lithium",
      B: "Sodium",
      C: "Potassium",
      D: "Cesium"
    },
    correct: "B",
    explanation: "Sodium is used as a coolant in fast breeder nuclear reactors.",
    topic: "S-block"
  },
  {
    id: "q100",
    question: "Which noble gas is used in advertising signs to produce orange-red glow?",
    options: {
      A: "Helium",
      B: "Neon",
      C: "Argon",
      D: "Krypton"
    },
    correct: "B",
    explanation: "Neon produces an orange-red glow when electricity passes through it in advertising signs.",
    topic: "P-block"
  }
];

export const getRandomQuestions = (count: number = 10): QuizQuestion[] => {
  const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getQuestionById = (id: string): QuizQuestion | undefined => {
  return quizQuestions.find(q => q.id === id);
};
