export type ModelElement = "C" | "O";

export type ModelAtom = readonly [
  element: ModelElement,
  x: number,
  y: number,
  z: number,
];

export type ModelBond = readonly [
  from: number,
  to: number,
  order: 1 | 2,
];

// PubChem CID 445639, conformer 0006CCC700000001. Coordinates are in ångströms.
// The 34 explicit hydrogen atoms in the source record are omitted for visual clarity.
export const OLEIC_MODEL_ATOMS = [
  ["O", 7.2438, 0.3284, -0.6585],
  ["O", 6.1472, -0.1564, 1.2753],
  ["C", -3.1503, -1.5706, -0.3069],
  ["C", -4.4422, -1.3743, 0.4892],
  ["C", -2.0942, -2.3907, 0.4411],
  ["C", -0.0012, 1.9226, -0.4319],
  ["C", 1.2016, 1.36, 0.3282],
  ["C", -5.5251, -0.6197, -0.2917],
  ["C", -1.2513, 1.9525, 0.4529],
  ["C", 2.4597, 1.359, -0.5429],
  ["C", -0.8105, -2.6942, -0.3381],
  ["C", -5.1402, 0.788, -0.7626],
  ["C", -2.4879, 2.4841, -0.2779],
  ["C", 3.6695, 0.8265, 0.2315],
  ["C", 0.2198, -3.5599, 0.3898],
  ["C", -4.8401, 1.7249, 0.3718],
  ["C", -3.7267, 2.4473, 0.5696],
  ["C", 4.9376, 0.7868, -0.6213],
  ["C", 1.4531, -3.8707, -0.4432],
  ["C", 6.1374, 0.2564, 0.1255],
] as const satisfies readonly ModelAtom[];

export const OLEIC_MODEL_BONDS = [
  [0, 19, 1],
  [1, 19, 2],
  [2, 3, 1],
  [2, 4, 1],
  [3, 7, 1],
  [4, 10, 1],
  [5, 6, 1],
  [5, 8, 1],
  [6, 9, 1],
  [7, 11, 1],
  [8, 12, 1],
  [9, 13, 1],
  [10, 14, 1],
  [11, 15, 1],
  [12, 16, 1],
  [13, 17, 1],
  [14, 18, 1],
  [15, 16, 2],
  [17, 19, 1],
] as const satisfies readonly ModelBond[];

export const OLEIC_ALKENE_ATOMS = [15, 16] as const;

export const OLEIC_MODEL_SOURCE =
  "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/445639/record/JSON?record_type=3d";
