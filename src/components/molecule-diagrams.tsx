type FullStructureProps = {
  product?: boolean;
  mirror?: boolean;
  className?: string;
  idPrefix: string;
};

type ReactionDiagramProps = {
  stage: number;
  showArrows: boolean;
  mirror: boolean;
  className?: string;
  idPrefix: string;
};

function ArrowDefinitions({ markerId }: { markerId: string }) {
  return (
    <defs>
      <marker id={markerId} markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4">
        <path d="M0 0L8 4L0 8Z" className="svg-arrow-head" />
      </marker>
    </defs>
  );
}

export function FullOleicStructure({ product = false, mirror = false, className, idPrefix }: FullStructureProps) {
  const titleId = `${idPrefix}-title`;
  const descriptionId = `${idPrefix}-description`;

  return (
    <svg
      className={className}
      viewBox="0 0 920 280"
      role="img"
      aria-labelledby={`${titleId} ${descriptionId}`}
    >
      <title id={titleId}>
        {product ? "9,10-dibromooctadecanoic acid structure" : "Oleic acid structure"}
      </title>
      <desc id={descriptionId}>
        {product
          ? `The eighteen-carbon chain contains a single bond between carbon 9 and carbon 10, with bromine attached to both carbons on opposite faces${mirror ? " in the mirror-related configuration" : ""}.`
          : "The eighteen-carbon chain contains one cis double bond between carbon 9 and carbon 10 and a carboxylic acid group at carbon 1."}
      </desc>
      <g className="svg-structure">
        <text x="54" y="91" className="svg-tail-label">HOOC—(CH₂)₇</text>
        <text x="665" y="91" className="svg-tail-label">(CH₂)₇—CH₃</text>
        <line x1="244" y1="94" x2="351" y2="135" className="svg-bond" />
        <line x1="568" y1="135" x2="662" y2="94" className="svg-bond" />
        <text x="342" y="157" className="svg-carbon">C</text>
        <text x="544" y="157" className="svg-carbon">C</text>
        <text x="337" y="188" className="svg-atom-number">9</text>
        <text x="537" y="188" className="svg-atom-number">10</text>
        {product ? (
          <line x1="373" y1="143" x2="542" y2="143" className="svg-bond" />
        ) : (
          <>
            <line x1="373" y1="134" x2="542" y2="134" className="svg-bond" />
            <line x1="373" y1="151" x2="542" y2="151" className="svg-bond svg-bond--pi" />
            <ellipse cx="458" cy="142" rx="109" ry="38" className="svg-pi-cloud" />
          </>
        )}
        {product ? (
          <>
            {mirror ? (
              <>
                <g className="svg-hashed-wedge">
                  <line x1="352" y1="118" x2="358" y2="114" />
                  <line x1="342" y1="101" x2="354" y2="95" />
                  <line x1="330" y1="81" x2="348" y2="71" />
                  <line x1="316" y1="59" x2="342" y2="45" />
                </g>
                <text x="279" y="47" className="svg-bromine">Br</text>
                <path d="M553 151L607 218L570 166Z" className="svg-solid-wedge" />
                <text x="606" y="229" className="svg-bromine">Br</text>
              </>
            ) : (
              <>
                <path d="M365 132L321 49L346 118Z" className="svg-solid-wedge" />
                <text x="279" y="47" className="svg-bromine">Br</text>
                <g className="svg-hashed-wedge">
                  <line x1="562" y1="170" x2="566" y2="166" />
                  <line x1="568" y1="183" x2="578" y2="175" />
                  <line x1="578" y1="198" x2="592" y2="186" />
                  <line x1="587" y1="214" x2="605" y2="198" />
                </g>
                <text x="606" y="229" className="svg-bromine">Br</text>
              </>
            )}
          </>
        ) : (
          <>
            <line x1="358" y1="164" x2="330" y2="221" className="svg-bond svg-bond--thin" />
            <line x1="557" y1="164" x2="585" y2="221" className="svg-bond svg-bond--thin" />
            <text x="309" y="248" className="svg-hydrogen">H</text>
            <text x="578" y="248" className="svg-hydrogen">H</text>
            <text x="417" y="48" className="svg-configuration">Z / cis</text>
          </>
        )}
      </g>
    </svg>
  );
}

function ChainTails() {
  return (
    <>
      <text x="35" y="213" className="svg-tail-label svg-tail-label--small">HOOC—(CH₂)₇—</text>
      <line x1="228" y1="196" x2="291" y2="176" className="svg-bond" />
      <line x1="469" y1="176" x2="531" y2="196" className="svg-bond" />
      <text x="538" y="213" className="svg-tail-label svg-tail-label--small">—(CH₂)₇—CH₃</text>
      <text x="282" y="201" className="svg-carbon">C</text>
      <text x="446" y="201" className="svg-carbon">C</text>
      <text x="278" y="233" className="svg-atom-number">9</text>
      <text x="439" y="233" className="svg-atom-number">10</text>
    </>
  );
}

function CurlyArrow({ d, markerId }: { d: string; markerId: string }) {
  return <path d={d} className="svg-electron-arrow" markerEnd={`url(#${markerId})`} />;
}

export function ReactionDiagram({ stage, showArrows, mirror, className, idPrefix }: ReactionDiagramProps) {
  const product = stage === 4;
  const titleId = `${idPrefix}-title`;
  const descriptionId = `${idPrefix}-description`;
  const markerId = `${idPrefix}-electron-arrow`;

  return (
    <svg
      className={className}
      viewBox="0 0 760 360"
      role="img"
      aria-labelledby={`${titleId} ${descriptionId}`}
    >
      <title id={titleId}>Oleic acid bromination reaction centre</title>
      <desc id={descriptionId}>
        {stage === 0 && "The cis carbon 9 to carbon 10 double bond is shown beneath an intact bromine molecule."}
        {stage === 1 && "The approaching bromine molecule is polarized by the electron-rich double bond."}
        {stage === 2 && "Three curved arrows show concerted formation of the bromonium ion from the alkene and polarized bromine."}
        {stage === 3 && "Bromide attacks carbon 10 from the face opposite the bridged bromine."}
        {stage === 4 && `The anti-addition product is shown${mirror ? " as its mirror-related form" : " as one representative enantiomer"}.`}
      </desc>
      <ArrowDefinitions markerId={markerId} />
      <g className="svg-structure">
        <ChainTails />
        {stage <= 2 ? (
          <>
            <line x1="313" y1="171" x2="446" y2="171" className="svg-bond" />
            <line x1="313" y1="188" x2="446" y2="188" className="svg-bond svg-bond--pi" />
            <ellipse cx="380" cy="180" rx="91" ry="36" className="svg-pi-cloud" />
            <line x1="296" y1="206" x2="279" y2="277" className="svg-bond svg-bond--thin" />
            <line x1="462" y1="206" x2="480" y2="277" className="svg-bond svg-bond--thin" />
            <text x="254" y="309" className="svg-hydrogen">H</text>
            <text x="473" y="309" className="svg-hydrogen">H</text>
          </>
        ) : (
          <line x1="313" y1="180" x2="446" y2="180" className="svg-bond" />
        )}

        {stage === 0 && (
          <g className="svg-stage-species">
            <text x="305" y="75" className="svg-bromine">Br</text>
            <line x1="351" y1="67" x2="405" y2="67" className="svg-bond svg-bond--bromine" />
            <text x="420" y="75" className="svg-bromine">Br</text>
            <text x="322" y="113" className="svg-caption">non-aqueous medium</text>
          </g>
        )}

        {stage === 1 && (
          <g className="svg-stage-species">
            <text x="307" y="82" className="svg-bromine">Br</text>
            <text x="330" y="51" className="svg-charge">δ+</text>
            <line x1="352" y1="73" x2="406" y2="73" className="svg-bond svg-bond--bromine svg-bond--polarized" />
            <text x="421" y="82" className="svg-bromine">Br</text>
            <text x="449" y="51" className="svg-charge">δ−</text>
            <path d="M385 117C383 132 381 143 380 153" className="svg-approach" markerEnd={`url(#${markerId})`} />
          </g>
        )}

        {stage === 2 && (
          <g className="svg-stage-species">
            <text x="342" y="82" className="svg-bromine">Br</text>
            <text x="365" y="49" className="svg-charge">δ+</text>
            <line x1="386" y1="73" x2="445" y2="73" className="svg-bond svg-bond--bromine svg-bond--polarized" />
            <text x="460" y="82" className="svg-bromine">Br</text>
            <text x="488" y="49" className="svg-charge">δ−</text>
            <circle cx="374" cy="99" r="3" className="svg-lone-pair" />
            <circle cx="382" cy="99" r="3" className="svg-lone-pair" />
            {showArrows && (
              <>
                <CurlyArrow markerId={markerId} d="M360 170C326 142 336 111 357 91" />
                <CurlyArrow markerId={markerId} d="M383 101C416 116 437 140 442 164" />
                <CurlyArrow markerId={markerId} d="M416 67C435 49 461 48 477 63" />
              </>
            )}
            <text x="309" y="333" className="svg-caption">concerted arrow-pushing model</text>
          </g>
        )}

        {stage === 3 && (
          <g className="svg-stage-species">
            <line x1="310" y1="169" x2="365" y2="93" className="svg-bond svg-bond--bromine" />
            <line x1="450" y1="169" x2="395" y2="93" className="svg-bond svg-bond--bromine" />
            <text x="355" y="81" className="svg-bromine">Br</text>
            <text x="398" y="48" className="svg-charge">+</text>
            <text x="368" y="321" className="svg-bromine">Br</text>
            <text x="411" y="290" className="svg-charge">−</text>
            <circle cx="353" cy="307" r="3" className="svg-lone-pair" />
            <circle cx="361" cy="307" r="3" className="svg-lone-pair" />
            {showArrows && (
              <>
                <CurlyArrow markerId={markerId} d="M362 296C389 267 429 242 447 208" />
                <CurlyArrow markerId={markerId} d="M424 135C417 105 402 92 390 87" />
              </>
            )}
            <text x="438" y="271" className="svg-caption">opposite-face attack</text>
          </g>
        )}

        {product && (
          <g className="svg-stage-species">
            {mirror ? (
              <>
                <g className="svg-hashed-wedge">
                  <line x1="293" y1="152" x2="299" y2="150" />
                  <line x1="284" y1="142" x2="294" y2="136" />
                  <line x1="273" y1="129" x2="289" y2="121" />
                  <line x1="262" y1="116" x2="284" y2="104" />
                </g>
                <text x="238" y="92" className="svg-bromine">Br</text>
                <path d="M455 164L503 88L470 174Z" className="svg-solid-wedge" />
                <text x="511" y="84" className="svg-bromine">Br</text>
              </>
            ) : (
              <>
                <path d="M305 164L257 88L290 174Z" className="svg-solid-wedge" />
                <text x="220" y="84" className="svg-bromine">Br</text>
                <g className="svg-hashed-wedge">
                  <line x1="461" y1="150" x2="467" y2="152" />
                  <line x1="466" y1="136" x2="476" y2="142" />
                  <line x1="471" y1="121" x2="487" y2="129" />
                  <line x1="476" y1="104" x2="498" y2="116" />
                </g>
                <text x="499" y="92" className="svg-bromine">Br</text>
              </>
            )}
            <text x="295" y="331" className="svg-caption">anti vicinal dibromide</text>
          </g>
        )}
      </g>
    </svg>
  );
}
