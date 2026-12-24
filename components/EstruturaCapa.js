// Diagrama da estrutura da capa (miolo 16 x 23 cm), em SVG, com ou sem orelhas.
const VERDE = "#16a34a";
const VERMELHO = "#dc2626";
const CINZA = "#7a7a7a";
const TEXTO = "#333333";

function Rotulo({ x, y, children, tamanho = 22 }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={tamanho} fill={TEXTO} fontFamily="inherit">
      {children}
    </text>
  );
}

function Dobra({ x, altura }) {
  return <line x1={x} y1="0" x2={x} y2={altura} stroke={CINZA} strokeWidth="1.5" strokeDasharray="9 6" />;
}

function Zona({ x, y, w, h }) {
  return <rect x={x} y={y} width={w} height={h} fill="none" stroke={VERDE} strokeWidth="1.5" />;
}

function CodigoBarras({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="112" height="67" fill="#fff" stroke={CINZA} strokeWidth="1.5" />
      <Rotulo x={x + 56} y={y + 38} tamanho={12}>CÓD. DE BARRAS</Rotulo>
    </g>
  );
}

function Legenda() {
  const itens = [
    { rotulo: "Margem de segurança", cor: VERDE, tracejado: false },
    { rotulo: "Dobra", cor: CINZA, tracejado: true },
    { rotulo: "Marca de corte", cor: VERMELHO, tracejado: false },
    { rotulo: "Sangria (área entre a borda e a marca de corte)", cor: "#bdbdbd", tracejado: false },
  ];
  return (
    <ul className="mt-4 grid gap-2 text-sm text-preto/80 sm:grid-cols-2">
      {itens.map((i) => (
        <li key={i.rotulo} className="flex items-center gap-3">
          <svg width="36" height="10" viewBox="0 0 36 10" aria-hidden="true">
            <line x1="0" y1="5" x2="36" y2="5" stroke={i.cor} strokeWidth="3" strokeDasharray={i.tracejado ? "8 5" : undefined} />
          </svg>
          {i.rotulo}
        </li>
      ))}
    </ul>
  );
}

export default function EstruturaCapa({ orelhas = false }) {
  const largura = orelhas ? 890 : 640;
  const titulo = orelhas ? "Estrutura da capa com orelhas" : "Estrutura da capa sem orelhas";
  return (
    <figure className="mt-6">
      <figcaption className="mb-2 text-sm font-semibold text-azul">{titulo}</figcaption>
      <svg viewBox={`0 0 ${largura} 455`} role="img" aria-label={titulo} className="w-full border border-cinza bg-cinza-claro">
        <title>{titulo}</title>
        <rect x="0" y="0" width={largura} height="455" fill="#f0f0f0" />
        <rect x={orelhas ? 12 : 10} y={orelhas ? 12 : 10} width={orelhas ? 866 : 619} height={orelhas ? 431 : 433} fill="none" stroke={VERMELHO} strokeWidth="1.5" />
        {orelhas ? (
          <g>
            <Zona x={22} y={21} w={104} h={413} />
            <Zona x={146} y={21} w={272} h={413} />
            <Zona x={473} y={21} w={272} h={413} />
            <Zona x={765} y={21} w={103} h={413} />
            <Dobra x={136} altura={455} />
            <Dobra x={429} altura={455} />
            <Dobra x={461} altura={455} />
            <Dobra x={755} altura={455} />
            <Rotulo x={74} y={200}>ORELHA</Rotulo>
            <Rotulo x={282} y={192} tamanho={26}>CONTRA</Rotulo>
            <Rotulo x={282} y={222} tamanho={26}>CAPA</Rotulo>
            <text transform="translate(452 228) rotate(-90)" textAnchor="start" fontSize="20" fill={TEXTO} fontFamily="inherit" letterSpacing="2">LOMBADA</text>
            <Rotulo x={609} y={202} tamanho={26}>CAPA</Rotulo>
            <Rotulo x={817} y={200}>ORELHA</Rotulo>
            <CodigoBarras x={283} y={348} />
          </g>
        ) : (
          <g>
            <Zona x={21} y={21} w={272} h={412} />
            <Zona x={348} y={21} w={271} h={412} />
            <Dobra x={304} altura={455} />
            <Dobra x={336} altura={455} />
            <Rotulo x={158} y={192} tamanho={26}>CONTRA</Rotulo>
            <Rotulo x={158} y={222} tamanho={26}>CAPA</Rotulo>
            <text transform="translate(327 228) rotate(-90)" textAnchor="start" fontSize="20" fill={TEXTO} fontFamily="inherit" letterSpacing="2">LOMBADA</text>
            <Rotulo x={484} y={202} tamanho={26}>CAPA</Rotulo>
            <CodigoBarras x={158} y={348} />
          </g>
        )}
      </svg>
      <Legenda />
    </figure>
  );
}
