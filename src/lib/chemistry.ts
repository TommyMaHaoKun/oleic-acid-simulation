export type ReactionStage = {
  id: string;
  label: string;
  title: string;
  summary: string;
  species: string;
  electronMovement: string;
  bonds: string[];
  diagramDescription: string;
};

export const OLEIC_ACID = {
  commonName: "Oleic acid",
  iupacName: "(9Z)-octadec-9-enoic acid",
  formula: "C18H34O2",
  condensedFormula: "HOOC(CH2)7CH=CH(CH2)7CH3",
  molarMass: "282.46 g mol−1",
  reactionCenter: "C9=C10",
  productName: "9,10-dibromooctadecanoic acid",
  productFormula: "C18H34Br2O2",
} as const;

export const REACTION_STAGES: ReactionStage[] = [
  {
    id: "reactants",
    label: "Reactants",
    title: "Locate the electron-rich bond",
    summary:
      "Oleic acid contains one cis carbon–carbon double bond. Its exposed π electron pair is the reaction site; the carboxyl group and carbon skeleton are spectators.",
    species: "Oleic acid + Br₂",
    electronMovement: "None yet. The π electrons are highlighted as the electron source.",
    bonds: ["C9=C10: one σ bond + one π bond", "Br–Br: intact"],
    diagramDescription:
      "Oleic acid is shown with a cis double bond between carbon 9 and carbon 10. A separate bromine molecule approaches above the double bond.",
  },
  {
    id: "polarization",
    label: "Polarization",
    title: "The alkene polarizes bromine",
    summary:
      "As Br₂ approaches, the π cloud repels its electrons. The nearer bromine becomes partially positive and therefore electrophilic; the farther bromine becomes partially negative.",
    species: "Oleic acid ··· Brδ+—Brδ−",
    electronMovement: "Induced polarization only; no complete charge separation yet.",
    bonds: ["C9=C10: unchanged", "Br–Br: polarized, still present"],
    diagramDescription:
      "The bromine molecule is polarized above the alkene. The bromine closer to the double bond is labelled partial positive and the farther bromine partial negative.",
  },
  {
    id: "bromonium",
    label: "Bromonium formation",
    title: "A bridged intermediate forms",
    summary:
      "The π pair bonds to the electrophilic bromine, a lone pair on that bromine closes the three-membered ring, and Br–Br cleaves heterolytically. A bromonium ion and Br⁻ result.",
    species: "Polarized reactants → bridged bromonium ion + Br⁻",
    electronMovement:
      "Three full curly arrows track the π pair, a nearer-bromine lone pair that closes the bridge, and the Br–Br bond pair that becomes a lone pair on Br⁻.",
    bonds: ["C9=C10 π bond: consumed", "Br–Br: broken", "Two bridged C–Br interactions: formed"],
    diagramDescription:
      "Curly arrows run from the alkene pi bond to the nearer bromine, from a nearer-bromine lone pair to the second alkene carbon, and from the bromine-bromine bond to the departing bromine.",
  },
  {
    id: "attack",
    label: "Ring opening",
    title: "Bromide attacks from the opposite face",
    summary:
      "Br⁻ donates a lone pair to a carbon from the side opposite the bridge. The corresponding bridge bond releases its pair back to bromine, opening the three-membered ring.",
    species: "Bromonium ion + attacking Br⁻",
    electronMovement:
      "One curly arrow begins at a bromide lone pair; another begins at the breaking C–Br bridge bond. Both arrows end at electron acceptors.",
    bonds: ["C10–Br: forming", "C10–Br bridge bond: breaking", "C9–Br: retained"],
    diagramDescription:
      "Bromide approaches carbon 10 from below, opposite the bridged bromine. Curly arrows show bond formation and opening of the bromonium ring.",
  },
  {
    id: "product",
    label: "Product",
    title: "Anti addition gives a vicinal dibromide",
    summary:
      "One bromine is attached to C9 and the other to C10 on opposite faces. Two stereocentres are created; attack from either face in an achiral environment gives a racemic pair.",
    species: "9,10-dibromooctadecanoic acid",
    electronMovement: "Complete. Every atom has a full valence shell and the net product is neutral.",
    bonds: ["C9=C10 becomes C9–C10", "C9–Br: formed", "C10–Br: formed"],
    diagramDescription:
      "The product has a carbon–carbon single bond between carbon 9 and carbon 10. Bromine substituents are shown on opposite faces using solid and hashed wedges.",
  },
];

export const NET_EQUATION = "C18H34O2 + Br2 → C18H34Br2O2";
