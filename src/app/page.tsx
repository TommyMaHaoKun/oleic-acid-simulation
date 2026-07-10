import { FullOleicStructure } from "@/components/molecule-diagrams";
import { OleicAcid3D } from "@/components/oleic-acid-3d";
import { ReactionSimulator } from "@/components/reaction-simulator";
import { ThemeToggle } from "@/components/theme-toggle";
import styles from "./page.module.css";

const sources = [
  {
    title: "PubChem — Oleic Acid (CID 445639)",
    detail: "Identity, formula, molecular mass and chemical descriptors.",
    href: "https://pubchem.ncbi.nlm.nih.gov/compound/445639",
  },
  {
    title: "IB Chemistry Guide — first assessment 2025",
    detail: "Reactivity 3.4: electrophiles, alkenes and electron-pair sharing reactions.",
    href: "https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides/chemistry-guide.pdf",
  },
  {
    title: "Mazzuca et al., Computational and Theoretical Chemistry (2023)",
    detail: "Bromonium intermediates and the kinetic preference for anti bromine addition.",
    href: "https://doi.org/10.1016/j.comptc.2023.114285",
  },
  {
    title: "Silbert, Journal of the American Oil Chemists’ Society (1984)",
    detail: "Oleic-acid-specific formation of 9,10-dibromostearic acid in a non-aqueous medium.",
    href: "https://electronicsandbooks.com/edt/manual/Magazine/J/Journal%20of%20the%20American%20Oil%20Chemists%27%20Society%20US/1984%20Volume%2061/6/1090-1092.pdf",
  },
  {
    title: "Read & Reid, Journal of the Chemical Society (1928)",
    detail: "Evidence that aqueous bromination of oleic acid gives more complex chemistry.",
    href: "https://doi.org/10.1039/JR9280000745",
  },
  {
    title: "CDC/NIOSH Pocket Guide — Bromine",
    detail: "Hazard and exposure information for elemental bromine.",
    href: "https://www.cdc.gov/niosh/npg/npgd0064.html",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label="Oleic Acid Reaction Lab home">
            Oleic Acid <span>Reaction Lab</span>
          </a>
          <nav className={styles.nav} aria-label="Page sections">
            <a href="#overview">Overview</a>
            <a href="#model">3D Model</a>
            <a href="#simulation">Simulation</a>
            <a href="#evidence">Evidence</a>
            <a href="#sources">Sources</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Electrophilic addition · IB Chemistry 3.4</p>
            <h1 id="hero-title">One double bond changes the molecule.</h1>
            <p className={styles.heroLead}>
              Follow Br₂ across the single <i>Z</i> double bond of oleic acid—from induced polarization to a bromonium ion and the anti-addition product.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryAction} href="#simulation">Open simulation</a>
              <a className={styles.secondaryAction} href="#evidence">Read the evidence</a>
            </div>
          </div>

          <div className={styles.heroMolecule}>
            <FullOleicStructure idPrefix="hero-oleic" className={styles.fullStructure} />
            <p className={styles.structureCaption}>
              HOOC(CH₂)₇CH=CH(CH₂)₇CH₃ <span>C9=C10 is the reaction centre.</span>
            </p>
          </div>
        </section>

        <section className={styles.identity} id="overview" aria-label="Oleic acid identity">
          <div><span>IUPAC name</span><strong>(9<i>Z</i>)-octadec-9-enoic acid</strong></div>
          <div><span>Molecular formula</span><strong>C₁₈H₃₄O₂</strong></div>
          <div><span>Molar mass</span><strong>282.46 g mol⁻¹</strong></div>
          <div><span>Functional classes</span><strong>Alkene · carboxylic acid</strong></div>
        </section>

        <section className={styles.section} id="model" aria-labelledby="model-title">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionIndex}>01 · Three-dimensional structure</p>
            <h2 id="model-title">Rotate the molecule in space.</h2>
            <p>
              Explore one computed oleic-acid conformer from PubChem. The C9=C10 reaction centre is highlighted in blue; drag to rotate and scroll or pinch to zoom.
            </p>
          </div>
          <OleicAcid3D />
        </section>

        <section className={styles.section} id="simulation" aria-labelledby="simulation-title">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionIndex}>02 · Interactive mechanism</p>
            <h2 id="simulation-title">Track every electron pair.</h2>
            <p>
              The net transformation is SL core content. The bromonium intermediate, curved-arrow mechanism and stereochemical outcome are shown as an HL extension.
            </p>
          </div>
          <ReactionSimulator />
        </section>

        <section className={styles.section} id="evidence" aria-labelledby="evidence-title">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionIndex}>03 · Molecular accounting</p>
            <h2 id="evidence-title">What changes—and what does not.</h2>
          </div>

          <div className={styles.accountingRows}>
            <article>
              <span>Bond change</span>
              <h3>The π bond is consumed.</h3>
              <p>The C9–C10 σ bond remains. Br–Br breaks, while one C9–Br and one C10–Br σ bond form.</p>
            </article>
            <article>
              <span>Electron pathway</span>
              <h3>No free Br⁺ is required.</h3>
              <p>Polarized Br₂ accepts the alkene π pair. The accepted model proceeds through a bridged bromonium ion and Br⁻.</p>
            </article>
            <article>
              <span>Stereochemistry</span>
              <h3>Addition is anti.</h3>
              <p>Opposite-face opening gives a racemic threo pair: (9<i>R</i>,10<i>R</i>) and (9<i>S</i>,10<i>S</i>).</p>
            </article>
            <article>
              <span>Conservation</span>
              <h3>The carbon skeleton is unchanged.</h3>
              <p>All 18 carbons and 34 hydrogens remain. The carboxyl group does not participate in this reaction.</p>
            </article>
          </div>

          <div className={styles.productFigure}>
            <FullOleicStructure idPrefix="evidence-product" className={styles.fullStructure} product />
            <div>
              <span className={styles.sectionIndex}>Product</span>
              <h3>9,10-dibromooctadecanoic acid</h3>
              <p>C₁₈H₃₄Br₂O₂ · a vicinal dibromide shown as one member of the mirror-related product pair.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contextSection}`} aria-labelledby="context-title">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionIndex}>04 · Observation and interpretation</p>
            <h2 id="context-title">A visible change, with limits.</h2>
          </div>

          <div className={styles.contextGrid}>
            <article>
              <h3>What can be observed</h3>
              <p>
                The orange-brown intensity of Br₂ decreases as bromine is consumed. The extent and appearance depend on concentration, medium and mixing; fading colour alone does not prove that only one product formed.
              </p>
            </article>
            <article>
              <h3>What this model assumes</h3>
              <p>
                The clean vicinal dibromide is modeled in a conceptual non-aqueous, non-nucleophilic medium. In water, the solvent can compete with Br⁻ and produce bromohydrin-rich, condition-dependent mixtures.
              </p>
            </article>
          </div>

          <aside className={styles.modelBoundary}>
            <strong>Real-world context</strong>
            <p>
              Oleic acyl chains are abundant in olive oil, chiefly esterified within triacylglycerols. This page isolates free oleic acid as a molecular model; it does not imply that olive oil is pure free oleic acid or that bromination occurs during cooking.
            </p>
          </aside>

          <aside className={styles.safetyNote}>
            <strong>Simulation only.</strong>
            <p>Bromine is corrosive, toxic by inhalation and capable of causing severe burns. This site provides no experimental procedure and should not be used as one.</p>
          </aside>
        </section>

        <section className={`${styles.section} ${styles.sourcesSection}`} id="sources" aria-labelledby="sources-title">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionIndex}>05 · Sources</p>
            <h2 id="sources-title">Evidence behind the model.</h2>
            <p>Primary scientific literature and authoritative chemical records were preferred.</p>
          </div>
          <ol className={styles.sourceList}>
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">{source.title}<span aria-hidden="true">↗</span></a>
                <p>{source.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Oleic Acid Reaction Lab · conceptual molecular simulation, not to scale.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
