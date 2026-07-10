# Oleic Acid Reaction Lab

An interactive, evidence-based simulation of electrophilic bromine addition across the C9=C10 bond of oleic acid.

## Scientific scope

The site models the non-aqueous reaction:

`HOOC(CH2)7CH=CH(CH2)7CH3 + Br2 → HOOC(CH2)7CHBr–CHBr(CH2)7CH3`

It follows Br₂ polarization, bromonium-ion formation, opposite-face bromide attack, and the racemic anti-addition product. The page explicitly separates the clean non-aqueous model from the more complex chemistry expected in water.

## Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Stack

- Next.js App Router
- React and TypeScript
- Native SVG molecular diagrams
- CSS variables for light and dark themes

No backend, database, user tracking, or external runtime API is used.
