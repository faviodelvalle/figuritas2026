<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
  <title>MESSIRVE2026 — Figuritas Mundial</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.24.7/babel.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body, #root { min-height: 100%; }
    body { background: #050A0E; color: #E8F4F8; font-family: "Space Grotesk", sans-serif; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: #0D1B26; }
    ::-webkit-scrollbar-thumb { background: #1E3347; border-radius: 2px; }
    #root { min-height: 100vh; }
  </style>
</head>
<body>
  <div id="root">
    <div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#050A0E;flex-direction:column;gap:16px;font-family:sans-serif;">
      <div style="width:40px;height:40px;border:3px solid #1E3347;border-top:3px solid #00FF87;border-radius:50%;animation:spin 1s linear infinite;"></div>
      <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
      <div style="color:#5A7A8A;font-size:13px;">Cargando MESSIRVE2026...</div>
    </div>
  </div>
  <script>
    window.storage = {
      get: function(key) { return Promise.resolve({ value: localStorage.getItem(key) }); },
      set: function(key, value) { localStorage.setItem(key, value); return Promise.resolve(); }
    };
  </script>
  <script type="text/babel" data-presets="react">

// ─── DATOS DE CONTACTO Y CONFIG ──────────────────────────────────────────────
const WA_NUM = "541123592459";
const WA_DISPLAY = "+54 11 2359-2459";
const IG_HANDLE = "@messirve2026";
const ADMIN_USER = "ADMINFA";
const ADMIN_PW = "BRUNO2018*MUNDIAL";
const RES_MINS = 20;
const CLOUDINARY_BASE = "https://res.cloudinary.com/dxen86i43/image/upload/f_auto,q_auto/figuritas2026/";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg:      "#050A0E",
  surface: "#0D1B26",
  card:    "#111E2E",
  border:  "#1E3347",
  glow:    "#00FF87",
  purple:  "#7B2FBE",
  blue:    "#0EA5E9",
  text:    "#E8F4F8",
  muted:   "#5A7A8A",
  danger:  "#FF4757",
  warn:    "#FFB800",
  gold:    "#FFD700",
};

const F = { sans: "'Space Grotesk', sans-serif", display: "'Space Grotesk', sans-serif" };

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
function GS() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${C.bg}; color: ${C.text}; font-family: ${F.sans}; -webkit-font-smoothing: antialiased; }
      input, select, textarea { font-family: ${F.sans}; }
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: ${C.surface}; }
      ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover { background: ${C.glow}44; }
      button { cursor: pointer; }
      a { text-decoration: none; }

      @keyframes glowPulse {
        0%, 100% { box-shadow: 0 0 0 0 ${C.glow}00; }
        50% { box-shadow: 0 0 20px 2px ${C.glow}33; }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      .fade-up { animation: fadeUp .35s ease both; }
      .card-hover {
        transition: border-color .2s, transform .18s;
      }
      .card-hover:hover {
        border-color: ${C.glow}88 !important;
        transform: translateY(-2px);
      }
      .btn-glow:hover {
        box-shadow: 0 0 24px ${C.glow}66;
      }
      .btn-purple:hover {
        box-shadow: 0 0 24px ${C.purple}88;
      }
    `}</style>
  );
}

// ─── PRECIOS ──────────────────────────────────────────────────────────────────
const DEFAULT_PRICES = { FWC: 3500, FOIL: 2500, TOP: 1900, PHOTO: 1200, BASE: 1000 };
const SPECIAL_PRICES_INIT = {
  // FWC especiales
  "s00": 25000,
  // Argentina
  "ARG_1": 5000,   // Escudo FOIL ARG
  "ARG_2": 3500,   // Formación ARG
  "ARG_3": 50000,  // Messi ⭐
  "ARG_4": 5000,   // Dibu Martínez
  "ARG_5": 3000,   // jugador común ARG
  "ARG_6": 3000,
  "ARG_7": 4000,   // Otamendi
  "ARG_8": 3000,
  "ARG_9": 4000,   // Paredes
  "ARG_10": 4000,  // Enzo Fernández
  "ARG_11": 4000,  // Julián Álvarez
  "ARG_12": 3000,
  "ARG_13": 3000,
  "ARG_14": 3000,
  "ARG_15": 3000,
  "ARG_16": 3000,
  "ARG_17": 5000,  // Nico Paz
  "ARG_18": 3000,
  "ARG_19": 3000,
  "ARG_20": 3000,
  // Francia
  "FRA_1": 3000,   // Escudo FOIL FRA
  "FRA_2": 2500,   // Formación FRA
  "FRA_20": 20000, // Mbappé
  "FRA_18": 5000,  // Dembélé
  "FRA_19": 4500,  // Griezmann
  // Portugal
  "POR_1": 3000,   // Escudo FOIL POR
  "POR_15": 20000, // Ronaldo
  "POR_18": 8000,  // Félix
  "POR_19": 6000,  // Leão
  // España
  "ESP_1": 3000,
  "ESP_15": 12000, // Yamal
  "ESP_18": 8000,  // Pedri
  // Brasil
  "BRA_1": 3000,
  "BRA_3": 12000,  // Vinicius
  "BRA_18": 7000,  // Rodrygo
  // Noruega
  "NOR_1": 3000,
  "NOR_15": 7500,  // Haaland
  // Inglaterra
  "ENG_1": 3000,
  "ENG_16": 2500,  // Bellingham
  // NZL
  "NZL_6": 10000,
  // Croacia
  "CRO_1": 3000,
  "CRO_15": 5000,  // Modrić
};
const PRICE_META = {
  FWC:   { label: "FWC Especial", emoji: "🌟", color: C.gold,   bg: "#1A1500", border: "#4A3A00" },
  FOIL:  { label: "Escudo FOIL",  emoji: "🛡️", color: C.blue,   bg: "#001525", border: "#0EA5E944" },
  TOP:   { label: "TOP Jugador",  emoji: "⭐", color: C.purple, bg: "#1A0A28", border: "#7B2FBE55" },
  PHOTO: { label: "Formación",    emoji: "📸", color: C.glow,   bg: "#001A0E", border: "#00FF8744" },
  BASE:  { label: "Jugador",      emoji: "👕", color: C.muted,  bg: C.card,    border: C.border },
};

// ─── PAÍSES ───────────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code:"MEX", name:"México",          flag:"🇲🇽", conf:"Sede",     group:"A", tops:["H. Lozano","S. Giménez","E. Álvarez"] },
  { code:"USA", name:"Estados Unidos",  flag:"🇺🇸", conf:"Sede",     group:"B", tops:["C. Pulisic","G. Reyna","T. Adams"] },
  { code:"CAN", name:"Canadá",          flag:"🇨🇦", conf:"Sede",     group:"C", tops:["A. Davies","J. David","J. Buchanan"] },
  { code:"ARG", name:"Argentina",       flag:"🇦🇷", conf:"CONMEBOL", group:"J", tops:["L. Messi","J. Álvarez","R. De Paul","E. Mac Allister"] },
  { code:"BRA", name:"Brasil",          flag:"🇧🇷", conf:"CONMEBOL", group:"C", tops:["Vinícius Jr.","Rodrygo","Raphinha","Endrick"] },
  { code:"URU", name:"Uruguay",         flag:"🇺🇾", conf:"CONMEBOL", group:"H", tops:["F. Valverde","D. Núñez","R. Bentancur"] },
  { code:"COL", name:"Colombia",        flag:"🇨🇴", conf:"CONMEBOL", group:"K", tops:["L. Díaz","J. Cuadrado","R. Arias"] },
  { code:"ECU", name:"Ecuador",         flag:"🇪🇨", conf:"CONMEBOL", group:"E", tops:["E. Caicedo","P. Estupiñán","J. Sarmiento"] },
  { code:"PAR", name:"Paraguay",        flag:"🇵🇾", conf:"CONMEBOL", group:"D", tops:["M. Almirón","A. Sanabria","O. Romero"] },
  { code:"CHI", name:"Chile",           flag:"🇨🇱", conf:"CONMEBOL", group:"K", tops:["A. Vidal","C. Aranguiz","B. Brereton"] },
  { code:"VEN", name:"Venezuela",       flag:"🇻🇪", conf:"CONMEBOL", group:"L", tops:["Y. Soteldo","S. Córdova","J. Martínez"] },
  { code:"BOL", name:"Bolivia",         flag:"🇧🇴", conf:"CONMEBOL", group:"L", tops:["C. Morales","B. Saucedo","M. Terceros"] },
  { code:"PER", name:"Perú",            flag:"🇵🇪", conf:"CONMEBOL", group:"I", tops:["P. Guerrero","C. Cueva","L. Iberico"] },
  { code:"ESP", name:"España",          flag:"🇪🇸", conf:"UEFA",     group:"H", tops:["Pedri","L. Yamal","R. Morata","Rodri"] },
  { code:"FRA", name:"Francia",         flag:"🇫🇷", conf:"UEFA",     group:"I", tops:["K. Mbappé","A. Griezmann","A. Tchouaméni"] },
  { code:"GER", name:"Alemania",        flag:"🇩🇪", conf:"UEFA",     group:"E", tops:["F. Wirtz","J. Musiala","T. Müller"] },
  { code:"ENG", name:"Inglaterra",      flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", conf:"UEFA",     group:"L", tops:["J. Bellingham","H. Kane","B. Saka"] },
  { code:"POR", name:"Portugal",        flag:"🇵🇹", conf:"UEFA",     group:"K", tops:["C. Ronaldo","B. Félix","R. Leão","Vitinha"] },
  { code:"NED", name:"Países Bajos",    flag:"🇳🇱", conf:"UEFA",     group:"F", tops:["V. van Dijk","F. de Jong","C. Gakpo"] },
  { code:"BEL", name:"Bélgica",         flag:"🇧🇪", conf:"UEFA",     group:"G", tops:["K. De Bruyne","R. Lukaku","J. Doku"] },
  { code:"CRO", name:"Croacia",         flag:"🇭🇷", conf:"UEFA",     group:"G", tops:["L. Modrić","M. Brozović","I. Gvardiol"] },
  { code:"AUT", name:"Austria",         flag:"🇦🇹", conf:"UEFA",     group:"J", tops:["M. Sabitzer","D. Alaba","C. Baumgartner"] },
  { code:"CHE", name:"Suiza",           flag:"🇨🇭", conf:"UEFA",     group:"B", tops:["G. Xhaka","B. Embolo","Y. Shaqiri"] },
  { code:"NOR", name:"Noruega",         flag:"🇳🇴", conf:"UEFA",     group:"I", tops:["E. Haaland","M. Ødegaard","A. Sörloth"] },
  { code:"TUR", name:"Turquía",         flag:"🇹🇷", conf:"UEFA",     group:"D", tops:["H. Çalhanoğlu","B. Yılmaz","A. Güler"] },
  { code:"SCO", name:"Escocia",         flag:"🏴󠁧󠁢󠁳󠁣󠁴󠁿", conf:"UEFA",     group:"C", tops:["A. Robertson","S. McTominay","J. McGinn"] },
  { code:"BIH", name:"Bosnia-Herz.",    flag:"🇧🇦", conf:"UEFA",     group:"B", tops:["E. Džeko","M. Pjanić","S. Kolasinac"] },
  { code:"MAR", name:"Marruecos",       flag:"🇲🇦", conf:"CAF",      group:"C", tops:["A. Hakimi","H. Ziyech","Y. En-Nesyri"] },
  { code:"EGY", name:"Egipto",          flag:"🇪🇬", conf:"CAF",      group:"G", tops:["M. Salah","T. Mohamed","R. Sobhi"] },
  { code:"SEN", name:"Senegal",         flag:"🇸🇳", conf:"CAF",      group:"A", tops:["S. Mané","I. Sarr","E. Mendy"] },
  { code:"RSA", name:"Sudáfrica",       flag:"🇿🇦", conf:"CAF",      group:"A", tops:["P. Tau","B. Zwane","S. Chaine"] },
  { code:"CIV", name:"Costa de Marfil", flag:"🇨🇮", conf:"CAF",      group:"E", tops:["S. Haller","F. Gradel","E. Zaha"] },
  { code:"GHA", name:"Ghana",           flag:"🇬🇭", conf:"CAF",      group:"I", tops:["A. Ayew","J. Ayew","M. Kudus"] },
  { code:"ALG", name:"Argelia",         flag:"🇩🇿", conf:"CAF",      group:"J", tops:["R. Mahrez","I. Bennacer","A. Belaïli"] },
  { code:"TUN", name:"Túnez",           flag:"🇹🇳", conf:"CAF",      group:"F", tops:["Y. Msakni","H. Ben Amor","E. Jaziri"] },
  { code:"MLI", name:"Malí",            flag:"🇲🇱", conf:"CAF",      group:"J", tops:["A. Traoré","M. Diallo","H. Kouyaté"] },
  { code:"HAI", name:"Haití",           flag:"🇭🇹", conf:"CONCACAF", group:"C", tops:["N. Noel","J. Pierre","D. Mettelus"] },
  { code:"PAN", name:"Panamá",          flag:"🇵🇦", conf:"CONCACAF", group:"L", tops:["A. Figuero","R. Murillo","J. Córdoba"] },
  { code:"QAT", name:"Qatar",           flag:"🇶🇦", conf:"AFC",      group:"B", tops:["A. Afif","H. Al-Haydos","B. Al-Rawi"] },
  { code:"JPN", name:"Japón",           flag:"🇯🇵", conf:"AFC",      group:"F", tops:["S. Mitoma","J. Ito","H. Morita"] },
  { code:"KOR", name:"Corea del Sur",   flag:"🇰🇷", conf:"AFC",      group:"A", tops:["H. Son","J. Hwang","Y. Lee Kang-in"] },
  { code:"AUS", name:"Australia",       flag:"🇦🇺", conf:"AFC",      group:"D", tops:["M. Leckie","H. Irvine","J. Hrustic"] },
  { code:"IRI", name:"Irán",            flag:"🇮🇷", conf:"AFC",      group:"G", tops:["S. Azmoun","M. Taremi","A. Jahanbakhsh"] },
  { code:"KSA", name:"Arabia Saudita",  flag:"🇸🇦", conf:"AFC",      group:"H", tops:["S. Al-Dawsari","Y. Al-Shahrani","F. Al-Bulayhi"] },
  { code:"IRQ", name:"Irak",            flag:"🇮🇶", conf:"AFC",      group:"I", tops:["A. Al-Hamdani","A. Karimi","B. Al-Rashidi"] },
  { code:"UZB", name:"Uzbekistán",      flag:"🇺🇿", conf:"AFC",      group:"K", tops:["E. Shomurodov","J. Komilov","I. Alijonov"] },
  { code:"NZL", name:"Nueva Zelanda",   flag:"🇳🇿", conf:"OFC",      group:"G", tops:["C. Wood","W. Coyle","T. Papadopoulos"] },
  { code:"JOR", name:"Jordania",        flag:"🇯🇴", conf:"AFC",      group:"J", tops:["Y. Al-Naimat","B. Khalil","M. Hani"] },
  { code:"COD", name:"Congo (RD)",      flag:"🇨🇩", conf:"CAF",      group:"K", tops:["B. Kebano","J. Kayembe","Y. Luyindama"] },
  { code:"CPV", name:"Cabo Verde",      flag:"🇨🇻", conf:"CAF",      group:"H", tops:["G. Ramos","J. Lopes","M. Semedo"] },
  { code:"CUW", name:"Curazao",         flag:"🏝", conf:"CONCACAF",  group:"E", tops:["R. Curiel","B. Ruiz","K. Bonevacia"] },
  { code:"SWE", name:"Suecia",          flag:"🇸🇪", conf:"UEFA",     group:"F", tops:["A. Isak","V. Lindelöf","D. Kulusevski"] },
];

const PLAYER_ROLES = ["Arquero tit.","Arquero sup.","Defensa cent. 1","Defensa cent. 2","Lateral der.","Lateral izq.","Medio def.","Medio cent.","Medio of.","Extremo der.","Extremo izq.","Delantero","Vol. box-to-box","2do delantero","Comodín","Promesa joven","Capitán","Referente"];

function buildCountryStickers(c) {
  const ss = [];
  ss.push({ key: `${c.code}_1`, num: `${c.code}1`, name: "Escudo oficial", type: "FOIL" });
  ss.push({ key: `${c.code}_2`, num: `${c.code}2`, name: "Formación grupal", type: "PHOTO" });
  PLAYER_ROLES.forEach((r, i) => ss.push({
    key: `${c.code}_${i + 3}`, num: `${c.code}${i + 3}`,
    name: c.tops?.[i] || r, type: c.tops?.[i] ? "TOP" : "BASE"
  }));
  return ss;
}

const FWC_STICKERS = [
  { key:"s00",   num:"00",    name:"Logo Panini",      type:"FWC" },
  { key:"fwc1",  num:"FWC1",  name:"Emblema Oficial",  type:"FWC" },
  { key:"fwc2",  num:"FWC2",  name:"Emblema (var.)",   type:"FWC" },
  { key:"fwc3",  num:"FWC3",  name:"Mascotas",         type:"FWC" },
  { key:"fwc4",  num:"FWC4",  name:"Slogan Oficial",   type:"FWC" },
  { key:"fwc5",  num:"FWC5",  name:"Balón Oficial",    type:"FWC" },
  { key:"fwc6",  num:"FWC6",  name:"Canadá Sede",      type:"FWC" },
  { key:"fwc7",  num:"FWC7",  name:"México Sede",      type:"FWC" },
  { key:"fwc8",  num:"FWC8",  name:"USA Sede",         type:"FWC" },
  { key:"fwc9",  num:"FWC9",  name:"MetLife Stadium",  type:"FWC" },
  { key:"fwc10", num:"FWC10", name:"Rose Bowl",        type:"FWC" },
  { key:"fwc11", num:"FWC11", name:"Estadio Azteca",   type:"FWC" },
  { key:"fwc12", num:"FWC12", name:"SoFi Stadium",     type:"FWC" },
  { key:"fwc13", num:"FWC13", name:"Dallas",           type:"FWC" },
  { key:"fwc14", num:"FWC14", name:"Vancouver",        type:"FWC" },
  { key:"fwc15", num:"FWC15", name:"Atlanta",          type:"FWC" },
  { key:"fwc16", num:"FWC16", name:"Seattle",          type:"FWC" },
  { key:"fwc17", num:"FWC17", name:"Toronto",          type:"FWC" },
];

const DEFAULT_PRODUCTS = [
  { id:"p1",  name:"Sobre Panini individual",   desc:"1 sobre original cerrado · 7 figuritas",          price:1500,  stock:200, emoji:"📦", category:"sobre"    },
  { id:"p2",  name:"Pack 10 sobres",            desc:"10 sobres Panini cerrados originales",             price:12000, stock:50,  emoji:"📦", category:"sobre"    },
  { id:"p3",  name:"Pack 25 sobres",            desc:"25 sobres cerrados — mejor precio",               price:28000, stock:30,  emoji:"📦", category:"sobre"    },
  { id:"p4",  name:"Pack 50 sobres",            desc:"50 sobres — el mejor precio por sobre",           price:52000, stock:15,  emoji:"📦", category:"sobre"    },
  { id:"p5",  name:"Lote 50 figuritas",         desc:"50 figuritas variadas sin repetir",               price:18000, stock:20,  emoji:"🎴", category:"lote"     },
  { id:"p6",  name:"Lote 100 figuritas",        desc:"100 figuritas variadas sin repetir",              price:33000, stock:10,  emoji:"🎴", category:"lote"     },
  { id:"p7",  name:"Lote ARG completo",         desc:"Las 20 figuritas de Argentina (con Messi)",       price:95000, stock:5,   emoji:"🇦🇷", category:"lote"    },
  { id:"p8",  name:"Álbum vacío + 10 sobres",   desc:"Álbum oficial Panini vacío + 10 sobres",         price:22000, stock:8,   emoji:"📖", category:"album"    },
  { id:"p9",  name:"Álbum COMPLETO sin pegar",  desc:"Álbum con las 980 figuritas sin pegar",          price:850000,stock:2,   emoji:"🏆", category:"album"    },
  { id:"p10", name:"Sobre Coca-Cola cerrado",   desc:"Edición especial Coca-Cola · coleccionable",     price:3500,  stock:40,  emoji:"🥤", category:"cocacola" },
  { id:"p11", name:"Pack 5 sobres Coca-Cola",   desc:"5 sobres edición Coca-Cola cerrados",            price:15000, stock:15,  emoji:"🥤", category:"cocacola" },
];

const PROVINCES_AR = ["Buenos Aires","CABA","Córdoba","Santa Fe","Mendoza","Tucumán","Entre Ríos","Salta","Misiones","Chaco","Corrientes","Santiago del Estero","San Juan","Jujuy","Río Negro","Neuquén","Formosa","Chubut","San Luis","Catamarca","La Rioja","La Pampa","Santa Cruz","Tierra del Fuego"];

// ─── SISTEMA DE COLECCIÓN (faltantes / repetidas / intercambios) ──────────────
function useCollection(userId) {
  const [col, setCol] = useState({ faltantes:{}, repetidas:{} });
  const [colUsers, setColUsers] = useState([]);

  useEffect(() => {
    if (!userId) return;
    const raw = localStorage.getItem("mw26_col_"+userId);
    if (raw) { try { setCol(JSON.parse(raw)); } catch{} }
    const ru = localStorage.getItem("mw26_colusers");
    if (ru) { try { setColUsers(JSON.parse(ru)); } catch{} }
  }, [userId]);

  const save = (next) => {
    setCol(next);
    localStorage.setItem("mw26_col_"+userId, JSON.stringify(next));
    // Actualizar en lista pública
    const ru = localStorage.getItem("mw26_colusers");
    let all = []; try { all = JSON.parse(ru)||[]; } catch{}
    const idx = all.findIndex(u => u.id === userId);
    const entry = { id:userId, faltantes:Object.keys(next.faltantes), repetidas:Object.keys(next.repetidas), ts:Date.now() };
    if (idx >= 0) all[idx] = entry; else all.push(entry);
    localStorage.setItem("mw26_colusers", JSON.stringify(all));
    setColUsers(all);
  };

  const toggleFaltante = (key) => {
    const n = { ...col };
    if (n.faltantes[key]) delete n.faltantes[key]; else n.faltantes[key] = 1;
    if (n.repetidas[key]) delete n.repetidas[key];
    save(n);
  };
  const toggleRepetida = (key, qty=1) => {
    const n = { ...col };
    if (n.repetidas[key]) { if (n.repetidas[key] >= qty) delete n.repetidas[key]; else n.repetidas[key]++; }
    else n.repetidas[key] = qty;
    if (n.faltantes[key]) delete n.faltantes[key];
    save(n);
  };

  // Encontrar matches: alguien tiene lo que me falta y yo tengo lo que a él le falta
  const findMatches = () => {
    const myF = Object.keys(col.faltantes);
    const myR = Object.keys(col.repetidas);
    return colUsers
      .filter(u => u.id !== userId)
      .map(u => {
        const theyHave = myF.filter(k => u.repetidas.includes(k));
        const iHave = (u.faltantes||[]).filter(k => myR.includes(k));
        const score = theyHave.length + iHave.length;
        return { ...u, theyHave, iHave, score };
      })
      .filter(u => u.score > 0)
      .sort((a,b) => b.score - a.score);
  };

  return { col, toggleFaltante, toggleRepetida, findMatches, colUsers };
}

function CollectionScreen({ user, setScreen }) {
  const uid = user?.id || "anonimo";
  const { col, toggleFaltante, toggleRepetida, findMatches } = useCollection(uid);
  const [tab, setTab] = useState("mi-album");
  const [selC, setSelC] = useState(COUNTRIES[0]);
  const [view, setView] = useState("paises");
  const matches = findMatches();
  const fCount = Object.keys(col.faltantes).length;
  const rCount = Object.keys(col.repetidas).length;

  const ss = useMemo(() => buildCountryStickers(selC), [selC]);

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"14px", paddingBottom:30 }}>
      <BackBtn onClick={() => setScreen("home")} label="Inicio" />

      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
        <span style={{ fontSize:36 }}>📋</span>
        <div>
          <div style={{ fontSize:22, fontWeight:700, color:C.text, letterSpacing:-0.5 }}>Mi álbum</div>
          <div style={{ fontSize:12, color:C.muted }}>Registrá faltantes y repetidas para encontrar intercambios</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:14 }}>
        {[
          [fCount, "me faltan", C.danger],
          [rCount, "repito", C.glow],
          [matches.length, "intercambios", C.purple],
        ].map(([v,l,col2]) => (
          <div key={l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 12px", textAlign:"center" }}>
            <div style={{ fontSize:22, fontWeight:700, color:col2 }}>{v}</div>
            <div style={{ fontSize:10, color:C.muted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:0, borderBottom:`1px solid ${C.border}`, marginBottom:16 }}>
        {[["mi-album","📋 Mi álbum"],["intercambios","🔄 Intercambios ("+matches.length+")"]].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)} style={{
            padding:"10px 16px", background:"none", border:"none",
            borderBottom:`2px solid ${tab===v ? C.glow : "transparent"}`,
            color: tab===v ? C.glow : C.muted, fontSize:12, fontWeight:600, cursor:"pointer"
          }}>{l}</button>
        ))}
      </div>

      {tab === "mi-album" && (
        <div>
          <div style={{ fontSize:11, color:C.muted, marginBottom:10 }}>
            Tocá una figurita para marcar como <span style={{ color:C.danger }}>Faltante</span> (1er toque) o <span style={{ color:C.glow }}>Repetida</span> (2do toque). Toque 3 = quitar.
          </div>
          {/* Selección de país */}
          <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:14 }}>
            <ChipBtn active={view==="paises"} onClick={() => setView("paises")}>🌍 Países</ChipBtn>
            <ChipBtn active={view==="fwc"} onClick={() => setView("fwc")}>🌟 FWC</ChipBtn>
          </div>

          {view === "paises" && (
            <>
              <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:12, maxHeight:120, overflowY:"auto" }}>
                {COUNTRIES.map(c => (
                  <button key={c.code} onClick={() => setSelC(c)} style={{
                    padding:"4px 8px", borderRadius:6, fontSize:11, fontWeight:600, cursor:"pointer",
                    background: selC.code===c.code ? `${C.glow}20` : C.card,
                    border:`1px solid ${selC.code===c.code ? C.glow : C.border}`,
                    color: selC.code===c.code ? C.glow : C.muted
                  }}>{c.flag} {c.code}</button>
                ))}
              </div>

              <div style={{ fontSize:14, fontWeight:700, color:C.text, marginBottom:10 }}>
                {selC.flag} {selC.name}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(90px, 1fr))", gap:5 }}>
                {ss.map(s => {
                  const isFal = !!col.faltantes[s.key];
                  const isRep = !!col.repetidas[s.key];
                  const m = PRICE_META[s.type];
                  return (
                    <button
                      key={s.key}
                      onClick={() => {
                        if (!isFal && !isRep) toggleFaltante(s.key);
                        else if (isFal) { toggleFaltante(s.key); toggleRepetida(s.key); }
                        else toggleRepetida(s.key);
                      }}
                      style={{
                        background: isFal ? `${C.danger}18` : isRep ? `${C.glow}18` : C.card,
                        border:`1.5px solid ${isFal ? C.danger : isRep ? C.glow : C.border}`,
                        borderRadius:7, padding:6, textAlign:"center", cursor:"pointer"
                      }}
                    >
                      <div style={{ fontSize:16, marginBottom:3 }}>{selC.flag}</div>
                      <div style={{ fontSize:9, fontWeight:700, color: isFal ? C.danger : isRep ? C.glow : C.muted }}>{s.num}</div>
                      <div style={{ fontSize:8, color:C.muted, lineHeight:1.2 }}>{s.name.slice(0,12)}</div>
                      {isFal && <div style={{ fontSize:8, color:C.danger, fontWeight:700 }}>FALTA</div>}
                      {isRep && <div style={{ fontSize:8, color:C.glow, fontWeight:700 }}>REPITO</div>}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {view === "fwc" && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(90px, 1fr))", gap:5 }}>
              {FWC_STICKERS.map(s => {
                const isFal = !!col.faltantes[s.key];
                const isRep = !!col.repetidas[s.key];
                return (
                  <button
                    key={s.key}
                    onClick={() => {
                      if (!isFal && !isRep) toggleFaltante(s.key);
                      else if (isFal) { toggleFaltante(s.key); toggleRepetida(s.key); }
                      else toggleRepetida(s.key);
                    }}
                    style={{
                      background: isFal ? `${C.danger}18` : isRep ? `${C.glow}18` : C.card,
                      border:`1.5px solid ${isFal ? C.danger : isRep ? C.glow : C.border}`,
                      borderRadius:7, padding:6, textAlign:"center", cursor:"pointer"
                    }}
                  >
                    <div style={{ fontSize:16, marginBottom:3 }}>🌟</div>
                    <div style={{ fontSize:9, fontWeight:700, color: isFal ? C.danger : isRep ? C.gold : C.muted }}>{s.num}</div>
                    <div style={{ fontSize:8, color:C.muted, lineHeight:1.2 }}>{s.name.slice(0,12)}</div>
                    {isFal && <div style={{ fontSize:8, color:C.danger, fontWeight:700 }}>FALTA</div>}
                    {isRep && <div style={{ fontSize:8, color:C.glow, fontWeight:700 }}>REPITO</div>}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === "intercambios" && (
        <div>
          {matches.length === 0 ? (
            <div style={{ textAlign:"center", padding:"40px 20px" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🔄</div>
              <div style={{ fontSize:16, fontWeight:700, color:C.text, marginBottom:8 }}>Sin intercambios aún</div>
              <div style={{ fontSize:13, color:C.muted }}>Marcá tus faltantes y repetidas para encontrar coleccionistas que coincidan</div>
            </div>
          ) : matches.map((m, i) => (
            <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"12px 14px", marginBottom:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                <div style={{ width:36, height:36, borderRadius:18, background:`${C.purple}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>👤</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text }}>Coleccionista #{(m.id||"").slice(-4).toUpperCase()}</div>
                  <Badge color={C.purple}>🔄 {m.score} figuritas en común</Badge>
                </div>
              </div>
              {m.theyHave.length > 0 && (
                <div style={{ marginBottom:6 }}>
                  <div style={{ fontSize:10, color:C.glow, fontWeight:600, marginBottom:3 }}>✅ Ellos tienen lo que me falta ({m.theyHave.length}):</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:3 }}>
                    {m.theyHave.slice(0,8).map(k => <Badge key={k} color={C.glow}>{k}</Badge>)}
                    {m.theyHave.length > 8 && <Badge color={C.muted}>+{m.theyHave.length-8} más</Badge>}
                  </div>
                </div>
              )}
              {m.iHave.length > 0 && (
                <div style={{ marginBottom:8 }}>
                  <div style={{ fontSize:10, color:C.blue, fontWeight:600, marginBottom:3 }}>⬆️ Yo tengo lo que les falta ({m.iHave.length}):</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:3 }}>
                    {m.iHave.slice(0,8).map(k => <Badge key={k} color={C.blue}>{k}</Badge>)}
                    {m.iHave.length > 8 && <Badge color={C.muted}>+{m.iHave.length-8} más</Badge>}
                  </div>
                </div>
              )}
              <a
                href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Hola! Vi en MESSIRVE2026 que podemos hacer un intercambio. Me faltan: ${m.theyHave.slice(0,5).join(", ")} y tengo repetidas: ${m.iHave.slice(0,5).join(", ")}`)}`}
                target="_blank" rel="noreferrer"
                style={{
                  display:"flex", alignItems:"center", justifyContent:"center", gap:6,
                  padding:"8px 14px", borderRadius:8,
                  background:"#25D36618", border:"1px solid #25D36644",
                  color:"#25D366", fontWeight:700, fontSize:12
                }}
              >💬 Coordinar intercambio por WhatsApp</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (n) => Number(n).toLocaleString("es-AR");
const fmtDate = (ts) => { const d = new Date(ts); return `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`; };
const getWeek = (ts) => { const d = new Date(ts); const s = new Date(d); s.setDate(d.getDate()-d.getDay()); return `${s.getDate()}/${s.getMonth()+1}`; };
const getMonthKey = (ts) => { const d = new Date(ts); return `${d.getMonth()+1}/${d.getFullYear()}`; };
const getYearKey = (ts) => String(new Date(ts).getFullYear());
const padOrder = (n) => String(n).padStart(4, "0");

// ─── UI COMPONENTS ────────────────────────────────────────────────────────────
function Badge({ children, color = C.glow, bg }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:3,
      padding:"2px 8px", borderRadius:20,
      background: bg || `${color}18`,
      border:`1px solid ${color}44`,
      color, fontSize:10, fontWeight:600, lineHeight:1.4,
      letterSpacing:.3
    }}>{children}</span>
  );
}

function ChipBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding:"5px 12px", borderRadius:20,
      border:`1.5px solid ${active ? C.glow : C.border}`,
      background: active ? `${C.glow}18` : "transparent",
      color: active ? C.glow : C.muted,
      fontSize:12, fontWeight:600, cursor:"pointer",
      transition:"all .15s", whiteSpace:"nowrap"
    }}>{children}</button>
  );
}

function Input({ label, error, ...props }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
      {label && <label style={{ fontSize:11, fontWeight:600, color:C.muted, letterSpacing:.4 }}>{label}</label>}
      <input {...props} style={{
        padding:"10px 12px", borderRadius:8,
        border:`1.5px solid ${error ? C.danger : C.border}`,
        background:C.card, color:C.text, fontSize:13, width:"100%",
        outline:"none", transition:"border-color .15s",
        ...(props.style || {})
      }} onFocus={e => e.target.style.borderColor = C.glow}
         onBlur={e => e.target.style.borderColor = error ? C.danger : C.border}
      />
      {error && <span style={{ fontSize:10, color:C.danger }}>⚠ {error}</span>}
    </div>
  );
}

function PrimaryBtn({ children, onClick, full, style: s, purple }) {
  const col = purple ? C.purple : C.glow;
  return (
    <button onClick={onClick} className={purple ? "btn-purple" : "btn-glow"} style={{
      background: `linear-gradient(135deg, ${col}22, ${col}11)`,
      border:`1.5px solid ${col}`,
      color: col, borderRadius:8, padding:"11px 22px",
      fontSize:13, fontWeight:700, cursor:"pointer",
      width: full ? "100%" : undefined,
      transition:"box-shadow .2s",
      ...(s || {})
    }}>{children}</button>
  );
}

function BackBtn({ onClick, label = "Volver" }) {
  return (
    <button onClick={onClick} style={{
      background:"none", border:"none", color:C.muted,
      fontSize:13, cursor:"pointer", padding:"0 0 12px",
      display:"flex", alignItems:"center", gap:5
    }}>← {label}</button>
  );
}

function StickyCart({ count, total, onClick }) {
  return (
    <div style={{
      position:"fixed", bottom:0, left:0, right:0,
      background:`${C.surface}F0`, backdropFilter:"blur(12px)",
      borderTop:`1px solid ${C.border}`,
      padding:"12px 20px", display:"flex", alignItems:"center",
      justifyContent:"space-between", zIndex:300, gap:12
    }}>
      <div>
        <div style={{ fontSize:12, color:C.muted }}>carrito</div>
        <div style={{ fontSize:16, fontWeight:700, color:C.text }}>
          {count} {count === 1 ? "figurita" : "items"} · <span style={{ color:C.glow }}>${fmt(total)}</span>
        </div>
      </div>
      {onClick && (
        <PrimaryBtn onClick={onClick}>Finalizar pedido →</PrimaryBtn>
      )}
    </div>
  );
}

function CDown({ expiry }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const iv = setInterval(() => {
      const d = expiry - Date.now();
      if (d <= 0) { setT("Expirada"); return; }
      setT(`${Math.floor(d/60000)}:${String(Math.floor((d%60000)/1000)).padStart(2,"0")}`);
    }, 1000);
    return () => clearInterval(iv);
  }, [expiry]);
  return <span style={{ color:C.warn, fontWeight:700 }}>⏱ {t}</span>;
}

// ─── STICKER CARD ─────────────────────────────────────────────────────────────
function StickerCard({ s, flag, av, sel, pr, onToggle }) {
  const m = PRICE_META[s.type];
  const avail = av > 0;
  const hasImg = false; // Cloudinary off por defecto hasta configurar

  return (
    <button
      onClick={() => { if (avail || sel) onToggle(s); }}
      className="card-hover"
      style={{
        background: sel ? `${m.color}10` : C.card,
        border:`1.5px solid ${sel ? m.color : avail ? C.border : C.border+"88"}`,
        borderRadius:10, padding:8, textAlign:"left",
        cursor: avail || sel ? "pointer" : "not-allowed",
        opacity: !avail && !sel ? .4 : 1,
        position:"relative", width:"100%"
      }}
    >
      {/* Figurita simulada */}
      <div style={{
        width:"100%", aspectRatio:"3/4",
        background:`linear-gradient(160deg, ${m.bg}, ${C.bg})`,
        border:`1px solid ${m.border}`,
        borderRadius:7, display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        marginBottom:6, overflow:"hidden", position:"relative"
      }}>
        <span style={{ fontSize:28, lineHeight:1 }}>{flag}</span>
        <div style={{ fontSize:9, fontWeight:700, color:m.color, marginTop:4, letterSpacing:.5 }}>{s.num}</div>
        {sel && (
          <div style={{
            position:"absolute", inset:0,
            background:`${m.color}22`,
            display:"flex", alignItems:"center", justifyContent:"center"
          }}>
            <span style={{ fontSize:24 }}>✓</span>
          </div>
        )}
      </div>

      <div style={{ marginBottom:3 }}>
        <Badge color={m.color}>{m.emoji} {m.label}</Badge>
      </div>
      <div style={{ fontSize:11, fontWeight:700, color:C.text, marginBottom:2, lineHeight:1.3 }}>{s.num}</div>
      <div style={{ fontSize:9, color:C.muted, lineHeight:1.3, minHeight:18, marginBottom:5 }}>{s.name}</div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize:9, color: avail ? C.glow : C.danger, fontWeight:600 }}>
          {avail ? `${av} disp.` : "sin stock"}
        </span>
        <span style={{ fontSize:12, fontWeight:700, color:m.color }}>${fmt(pr)}</span>
      </div>
    </button>
  );
}

// ─── SCREENS ──────────────────────────────────────────────────────────────────

function HomeScreen({ setScreen, cart, getP }) {
  const cartCount = Object.keys(cart).length;
  const cartTotal = Object.values(cart).reduce((a, s) => a + getP(s), 0);

  const featured = [
    { flag:"🇦🇷", label:"Argentina", code:"ARG", hot:true },
    { flag:"🌟", label:"FWC Especiales", code:"FWC", hot:true },
    { flag:"🇵🇹", label:"Portugal", code:"POR" },
    { flag:"🇫🇷", label:"Francia", code:"FRA" },
    { flag:"🇧🇷", label:"Brasil", code:"BRA" },
    { flag:"🇪🇸", label:"España", code:"ESP" },
  ];

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"16px 14px", paddingBottom:cartCount ? 90 : 20 }}>

      {/* HERO */}
      <div className="fade-up" style={{
        background:`linear-gradient(160deg, ${C.surface}, ${C.bg})`,
        border:`1px solid ${C.border}`,
        borderRadius:16, padding:"32px 24px", marginBottom:20,
        position:"relative", overflow:"hidden"
      }}>
        {/* Glow de fondo */}
        <div style={{
          position:"absolute", top:-60, right:-60,
          width:200, height:200, borderRadius:"50%",
          background:`${C.glow}08`, filter:"blur(60px)", pointerEvents:"none"
        }}/>
        <div style={{
          position:"absolute", bottom:-40, left:-40,
          width:160, height:160, borderRadius:"50%",
          background:`${C.purple}10`, filter:"blur(50px)", pointerEvents:"none"
        }}/>

        <div style={{ position:"relative" }}>
          <div style={{ marginBottom:8 }}>
            <Badge color={C.glow}>⚽ FIFA World Cup 2026</Badge>
          </div>
          <div style={{
            fontSize:38, fontWeight:700, color:C.text,
            lineHeight:1.1, marginBottom:6, letterSpacing:-1
          }}>
            Figuritas<br />
            <span style={{ color:C.glow }}>Messi</span>
            <span style={{ color:C.muted, fontWeight:300 }}>RVE</span>
          </div>
          <p style={{ color:C.muted, fontSize:14, marginBottom:20, lineHeight:1.6, maxWidth:320 }}>
            Repetidas del álbum Panini oficial. Comprá por selección, lotes o especiales FWC.
          </p>

          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <PrimaryBtn onClick={() => setScreen("shop")}>Ver figuritas →</PrimaryBtn>
            <PrimaryBtn purple onClick={() => setScreen("products")}>Lotes & sobres</PrimaryBtn>
          </div>

          <div style={{
            display:"flex", gap:20, marginTop:20,
            borderTop:`1px solid ${C.border}`, paddingTop:16, flexWrap:"wrap"
          }}>
            {[
              ["51", "selecciones"],
              ["+", "figuritas FOIL"],
              ["WhatsApp", "pago y envío"],
            ].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontSize:18, fontWeight:700, color:C.glow }}>{v}</div>
                <div style={{ fontSize:11, color:C.muted }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PAÍSES DESTACADOS */}
      <div style={{ marginBottom:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <div style={{ fontSize:14, fontWeight:600, color:C.text }}>Destacados</div>
          <button onClick={() => setScreen("shop")} style={{ background:"none", border:"none", color:C.muted, fontSize:12, cursor:"pointer" }}>
            Ver todos →
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:8 }}>
          {featured.map(f => (
            <button
              key={f.code}
              className="card-hover"
              onClick={() => f.code === "FWC" ? setScreen("fwc") : (setScreen("country"), null)}
              style={{
                background:C.card, border:`1.5px solid ${f.hot ? C.glow+"44" : C.border}`,
                borderRadius:10, padding:"14px 10px", textAlign:"center", cursor:"pointer"
              }}
            >
              <div style={{ fontSize:28, marginBottom:4 }}>{f.flag}</div>
              <div style={{ fontSize:11, fontWeight:600, color: f.hot ? C.glow : C.text }}>{f.label}</div>
              {f.hot && <div style={{ marginTop:4 }}><Badge color={C.warn}>🔥 hot</Badge></div>}
            </button>
          ))}
        </div>
      </div>

      {/* CONTACTO */}
      <div style={{
        background:C.card, border:`1px solid ${C.border}`,
        borderRadius:12, padding:16, display:"flex", gap:12, flexWrap:"wrap"
      }}>
        <a href={`https://wa.me/${WA_NUM}`} target="_blank" rel="noreferrer" style={{
          flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:8,
          padding:"10px 16px", borderRadius:8,
          background:`#25D36618`, border:`1px solid #25D36644`,
          color:"#25D366", fontWeight:700, fontSize:13
        }}>
          💬 {WA_DISPLAY}
        </a>
        <a href={`https://instagram.com/${IG_HANDLE.replace("@","")}`} target="_blank" rel="noreferrer" style={{
          flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:8,
          padding:"10px 16px", borderRadius:8,
          background:`${C.purple}18`, border:`1px solid ${C.purple}44`,
          color:C.purple, fontWeight:700, fontSize:13
        }}>
          📸 {IG_HANDLE}
        </a>
      </div>

      {cartCount > 0 && <StickyCart count={cartCount} total={cartTotal} onClick={() => setScreen("cart")} />}
    </div>
  );
}

function ShopScreen({ setScreen, setSelC, cart, getAvail }) {
  const [srch, setSrch] = useState("");
  const [conf, setConf] = useState("Todos");
  const [grp, setGrp] = useState("Todos");
  const confs = ["Todos","Sede","CONMEBOL","UEFA","CAF","AFC","CONCACAF","OFC"];
  const groups = ["Todos","A","B","C","D","E","F","G","H","I","J","K","L"];
  const cartCount = Object.keys(cart).length;
  const cartTotal = Object.values(cart).reduce((a, s) => a + s.price || 0, 0);

  const filtered = useMemo(() => COUNTRIES.filter(c => {
    const q = srch.toLowerCase();
    return (!q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q))
      && (conf === "Todos" || c.conf === conf)
      && (grp === "Todos" || c.group === grp);
  }), [srch, conf, grp]);

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"14px 14px", paddingBottom: cartCount ? 90 : 20 }}>
      <BackBtn onClick={() => setScreen("home")} label="Inicio" />

      {/* FWC Banner */}
      <button
        onClick={() => setScreen("fwc")}
        className="card-hover"
        style={{
          width:"100%", background:`linear-gradient(135deg, #1A1500, ${C.card})`,
          border:`1.5px solid ${C.gold}44`, borderRadius:12, padding:"14px 16px",
          display:"flex", alignItems:"center", gap:12, marginBottom:16, cursor:"pointer"
        }}
      >
        <span style={{ fontSize:32 }}>🌟</span>
        <div style={{ textAlign:"left" }}>
          <div style={{ fontWeight:700, fontSize:14, color:C.gold }}>Especiales FWC — las más buscadas</div>
          <div style={{ fontSize:12, color:C.muted, marginTop:2 }}>Metálicas, estadios, mascotas y logos oficiales</div>
        </div>
        <span style={{ marginLeft:"auto", color:C.gold, fontSize:18 }}>→</span>
      </button>

      {/* Search */}
      <input
        style={{
          width:"100%", padding:"10px 14px", borderRadius:8,
          border:`1.5px solid ${C.border}`, background:C.card,
          color:C.text, fontSize:13, marginBottom:12, outline:"none"
        }}
        placeholder="Buscar selección..."
        value={srch} onChange={e => setSrch(e.target.value)}
      />

      {/* Filters */}
      <div style={{ marginBottom:8 }}>
        <div style={{ fontSize:11, color:C.muted, marginBottom:5, letterSpacing:.4 }}>CONFEDERACIÓN</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:10 }}>
          {confs.map(c => <ChipBtn key={c} active={conf===c} onClick={() => setConf(c)}>{c}</ChipBtn>)}
        </div>
        <div style={{ fontSize:11, color:C.muted, marginBottom:5, letterSpacing:.4 }}>GRUPO</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:12 }}>
          {groups.map(g => <ChipBtn key={g} active={grp===g} onClick={() => setGrp(g)}>{g}</ChipBtn>)}
        </div>
      </div>

      <div style={{ fontSize:12, color:C.muted, marginBottom:12 }}>
        {filtered.length} selecciones
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:8 }}>
        {filtered.map(c => {
          const ss = buildCountryStickers(c);
          const inCart = ss.filter(s => cart[s.key]).length;
          const avail = ss.filter(s => getAvail(s.key) > 0).length;
          return (
            <button
              key={c.code}
              className="card-hover"
              style={{
                background:C.card, border:`1.5px solid ${inCart > 0 ? C.glow+"55" : C.border}`,
                borderRadius:12, padding:"14px", cursor:"pointer", textAlign:"left"
              }}
              onClick={() => { setSelC(c); setScreen("country"); }}
            >
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <span style={{ fontSize:28 }}>{c.flag}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:C.text }}>{c.name}</div>
                  <div style={{ fontSize:11, color:C.muted }}>Gr. {c.group} · {c.conf}</div>
                </div>
                {inCart > 0 && <Badge color={C.glow}>🛒 {inCart}</Badge>}
              </div>
              <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                <Badge color={C.blue}>🛡️ FOIL</Badge>
                <Badge color={C.purple}>⭐ {c.tops?.length || 0} TOP</Badge>
                <Badge color={avail > 0 ? C.glow : C.danger}>
                  {avail > 0 ? `${avail} disp.` : "sin stock"}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>

      {cartCount > 0 && <StickyCart count={cartCount} total={Object.values(cart).reduce((a,s) => a + (s.price||0), 0)} onClick={() => setScreen("cart")} />}
    </div>
  );
}

function CountryScreen({ selC: country, setScreen, cart, setCart, getP, getAvail }) {
  const [fil, setFil] = useState("todas");
  const ss = useMemo(() => buildCountryStickers(country), [country]);
  const fd = useMemo(() => {
    if (fil === "stock") return ss.filter(s => getAvail(s.key) > 0);
    if (fil === "top") return ss.filter(s => s.type === "TOP" || s.type === "FOIL");
    if (fil === "carrito") return ss.filter(s => cart[s.key]);
    return ss;
  }, [ss, fil, cart, getAvail]);

  const inCart = ss.filter(s => cart[s.key]);
  const cartTotal = Object.values(cart).reduce((a, s) => a + getP(s), 0);
  const cartCount = Object.keys(cart).length;

  const toggle = (s) => setCart(p => {
    const n = { ...p };
    if (n[s.key]) delete n[s.key]; else n[s.key] = s;
    return n;
  });

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"14px 14px", paddingBottom: cartCount ? 90 : 20 }}>
      <BackBtn onClick={() => setScreen("shop")} label="Países" />

      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
        <span style={{ fontSize:48 }}>{country.flag}</span>
        <div>
          <div style={{ fontSize:24, fontWeight:700, color:C.text, letterSpacing:-0.5 }}>{country.name}</div>
          <div style={{ fontSize:12, color:C.muted }}>
            {country.conf} · Grupo {country.group}
          </div>
          {country.tops?.length > 0 && (
            <div style={{ fontSize:11, color:C.glow, marginTop:3 }}>
              ⭐ {country.tops.slice(0,2).join(" · ")}
            </div>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:14 }}>
        {[
          [inCart.length, "en carrito", C.glow],
          [ss.filter(s => getAvail(s.key) > 0).length, "disponibles", C.blue],
          [ss.length, "total fichas", C.muted],
        ].map(([v, l, col]) => (
          <div key={l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 12px", textAlign:"center" }}>
            <div style={{ fontSize:20, fontWeight:700, color:col }}>{v}</div>
            <div style={{ fontSize:10, color:C.muted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:14 }}>
        {[["todas","Todas"],["stock","Con stock"],["top","TOP/FOIL"],["carrito","Carrito"]].map(([v,l]) => (
          <ChipBtn key={v} active={fil===v} onClick={() => setFil(v)}>{l}</ChipBtn>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))", gap:6 }}>
        {fd.map(s => (
          <StickerCard
            key={s.key} s={s} flag={country.flag}
            av={getAvail(s.key)} sel={!!cart[s.key]}
            pr={getP(s)} onToggle={toggle}
          />
        ))}
      </div>

      {cartCount > 0 && <StickyCart count={cartCount} total={cartTotal} onClick={() => setScreen("cart")} />}
    </div>
  );
}

function FWCScreen({ setScreen, cart, setCart, getP, getAvail }) {
  const cartCount = Object.keys(cart).length;
  const cartTotal = Object.values(cart).reduce((a, s) => a + getP(s), 0);
  const toggle = (s) => setCart(p => { const n = {...p}; if (n[s.key]) delete n[s.key]; else n[s.key] = s; return n; });

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"14px", paddingBottom: cartCount ? 90 : 20 }}>
      <BackBtn onClick={() => setScreen("shop")} label="Países" />

      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
        <span style={{ fontSize:40 }}>🌟</span>
        <div>
          <div style={{ fontSize:24, fontWeight:700, color:C.gold, letterSpacing:-0.5 }}>FWC Especiales</div>
          <div style={{ fontSize:12, color:C.muted }}>Figuritas metálicas y de edición limitada</div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))", gap:6 }}>
        {FWC_STICKERS.map(s => (
          <StickerCard key={s.key} s={s} flag="🌟" av={getAvail(s.key)} sel={!!cart[s.key]} pr={getP(s)} onToggle={toggle} />
        ))}
      </div>

      {cartCount > 0 && <StickyCart count={cartCount} total={cartTotal} onClick={() => setScreen("cart")} />}
    </div>
  );
}

function ProductsScreen({ cart, setCart, getP, products, setScreen }) {
  const [cat, setCat] = useState("todos");
  const cats = [["todos","Todos"],["sobre","Sobres"],["lote","Lotes"],["album","Álbumes"],["cocacola","Coca-Cola"]];
  const filtered = useMemo(() => cat === "todos" ? products : products.filter(p => p.category === cat), [cat, products]);
  const cartCount = Object.keys(cart).length;
  const cartTotal = Object.values(cart).reduce((a, s) => a + getP(s), 0);

  const toggle = (p) => setCart(prev => {
    const n = { ...prev };
    if (n[p.id]) delete n[p.id]; else n[p.id] = { ...p, key:p.id, _isProduct:true };
    return n;
  });

  return (
    <div style={{ maxWidth:960, margin:"0 auto", padding:"14px", paddingBottom: cartCount ? 90 : 20 }}>
      <BackBtn onClick={() => setScreen("home")} label="Inicio" />
      <div style={{ marginBottom:16 }}>
        <div style={{ fontSize:24, fontWeight:700, color:C.text, letterSpacing:-0.5, marginBottom:4 }}>Lotes & Productos</div>
        <div style={{ fontSize:13, color:C.muted }}>Sobres, lotes armados y álbumes oficiales</div>
      </div>

      <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:16 }}>
        {cats.map(([v,l]) => <ChipBtn key={v} active={cat===v} onClick={() => setCat(v)}>{l}</ChipBtn>)}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:10 }}>
        {filtered.map(p => {
          const sel = !!cart[p.id];
          const avail = p.stock > 0;
          return (
            <div
              key={p.id}
              className="card-hover"
              onClick={() => { if (avail || sel) toggle(p); }}
              style={{
                background: sel ? `${C.glow}0A` : C.card,
                border:`1.5px solid ${sel ? C.glow : avail ? C.border : C.border+"55"}`,
                borderRadius:12, padding:16, cursor: avail || sel ? "pointer" : "not-allowed",
                opacity: !avail && !sel ? .5 : 1
              }}
            >
              <div style={{ fontSize:36, textAlign:"center", marginBottom:10 }}>{p.emoji}</div>
              <div style={{ fontWeight:700, fontSize:14, color:C.text, textAlign:"center", marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:12, color:C.muted, textAlign:"center", marginBottom:12, lineHeight:1.5 }}>{p.desc}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:17, color:C.glow }}>${fmt(p.price)}</span>
                <Badge color={avail ? C.glow : C.danger}>{avail ? `${p.stock} disp.` : "sin stock"}</Badge>
              </div>
              {sel && (
                <div style={{
                  marginTop:10, background:`${C.glow}18`, border:`1px solid ${C.glow}44`,
                  borderRadius:6, padding:"5px 10px", textAlign:"center",
                  fontSize:12, fontWeight:600, color:C.glow
                }}>✓ En carrito</div>
              )}
            </div>
          );
        })}
      </div>

      {cartCount > 0 && <StickyCart count={cartCount} total={cartTotal} onClick={() => setScreen("cart")} />}
    </div>
  );
}

function CartScreen({ setScreen, cart, setCart, getP, startRes, expiry, user }) {
  const entries = useMemo(() => Object.values(cart), [cart]);
  const total = entries.reduce((a, s) => a + getP(s), 0);

  if (!entries.length) return (
    <div style={{ maxWidth:600, margin:"0 auto", padding:"14px", textAlign:"center", paddingTop:60 }}>
      <div style={{ fontSize:56, marginBottom:12 }}>🛒</div>
      <div style={{ fontSize:20, fontWeight:700, color:C.text, marginBottom:8 }}>Carrito vacío</div>
      <div style={{ fontSize:13, color:C.muted, marginBottom:24 }}>Buscá figuritas por selección o elegí un lote</div>
      <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
        <PrimaryBtn onClick={() => setScreen("shop")}>Ver figuritas →</PrimaryBtn>
        <PrimaryBtn purple onClick={() => setScreen("products")}>Lotes & sobres</PrimaryBtn>
      </div>
    </div>
  );

  const byGroup = useMemo(() => {
    const m = {};
    entries.forEach(s => {
      if (s._isProduct) {
        if (!m["__p"]) m["__p"] = { label:"Lotes & Productos", emoji:"🎴", items:[] };
        m["__p"].items.push(s);
      } else {
        const c = COUNTRIES.find(c2 => s.key?.startsWith(c2.code+"_")) || { name:"FWC", flag:"🌟", code:"FWC" };
        if (!m[c.code]) m[c.code] = { label:c.name, emoji:c.flag, items:[] };
        m[c.code].items.push(s);
      }
    });
    return Object.values(m);
  }, [entries]);

  return (
    <div style={{ maxWidth:640, margin:"0 auto", padding:"14px", paddingBottom:100 }}>
      <BackBtn onClick={() => setScreen("shop")} label="Seguir buscando" />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:700, color:C.text }}>Tu pedido</div>
          <div style={{ fontSize:13, color:C.muted }}>{entries.length} items seleccionados</div>
        </div>
        {expiry && (
          <div style={{ background:`${C.warn}18`, border:`1px solid ${C.warn}44`, borderRadius:8, padding:"6px 12px", fontSize:12 }}>
            <CDown expiry={expiry} /> para confirmar
          </div>
        )}
      </div>

      {byGroup.map(g => {
        const sub = g.items.reduce((a, s) => a + getP(s), 0);
        return (
          <div key={g.label} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, marginBottom:8, overflow:"hidden" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", borderBottom:`1px solid ${C.border}` }}>
              <span style={{ fontSize:18 }}>{g.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:13, color:C.text }}>{g.label}</div>
                <div style={{ fontSize:11, color:C.muted }}>{g.items.length} items</div>
              </div>
              <div style={{ fontWeight:700, color:C.glow, fontSize:14 }}>${fmt(sub)}</div>
            </div>
            {g.items.map(s => {
              const meta = s._isProduct ? { emoji:"🎴", label:"Producto", color:C.muted } : PRICE_META[s.type];
              return (
                <div key={s.key||s.id} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px", borderBottom:`1px solid ${C.border}22` }}>
                  <span style={{ fontSize:14, flexShrink:0 }}>{meta.emoji}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{s.num||s.id} — {s.name}</div>
                    <div style={{ fontSize:10, color:meta.color }}>{meta.label}</div>
                  </div>
                  <div style={{ fontWeight:700, color:meta.color, fontSize:13, marginRight:8 }}>${fmt(getP(s))}</div>
                  <button
                    onClick={() => setCart(p => { const n={...p}; delete n[s.key||s.id]; return n; })}
                    style={{ background:`${C.danger}22`, border:"none", color:C.danger, borderRadius:6, width:24, height:24, fontSize:12, fontWeight:700, cursor:"pointer" }}
                  >✕</button>
                </div>
              );
            })}
          </div>
        );
      })}

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"12px 16px", marginBottom:12 }}>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:18, fontWeight:700 }}>
          <span style={{ color:C.muted }}>Total</span>
          <span style={{ color:C.glow }}>${fmt(total)}</span>
        </div>
      </div>

      <PrimaryBtn full onClick={async () => {
        const sk = entries.filter(s => !s._isProduct).map(s => s.key);
        if (sk.length && !expiry) await startRes(sk);
        setScreen("checkout");
      }}>Continuar con el pedido →</PrimaryBtn>
    </div>
  );
}

function CheckoutScreen({ user, setUser, cart, setCart, getP, setScreen, placeOrder, expiry }) {
  const [step, setStep] = useState(user?.nombre ? 2 : 1);
  const [quick, setQuick] = useState({ nombre:user?.nombre||"", apellido:user?.apellido||"", email:user?.email||"" });
  const [delivery, setDelivery] = useState("retiro");
  const [pro, setPro] = useState({ dni:"", telefono:"", direccion:"", codigoPostal:"", provincia:"", esAR:true });
  const [done, setDone] = useState(null);
  const [errs, setErrs] = useState({});
  const entries = Object.values(cart);
  const total = entries.reduce((a, s) => a + getP(s), 0);

  const vQ = () => {
    const e = {};
    if (!quick.nombre.trim()) e.nombre = "Requerido";
    if (!quick.apellido.trim()) e.apellido = "Requerido";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(quick.email)) e.email = "Email inválido";
    return e;
  };
  const vP = () => {
    const e = {};
    if (delivery === "envio") {
      if (!/^\d{7,8}$/.test(pro.dni)) e.dni = "DNI inválido";
      if (pro.telefono.length < 8) e.tel = "Requerido";
      if (!pro.direccion.trim()) e.dir = "Requerido";
      if (!pro.codigoPostal.trim()) e.cp = "Requerido";
      if (!pro.provincia) e.prov = "Seleccioná provincia";
    }
    return e;
  };

  const buildWA = (o) => {
    const ls = [
      `*🌍 Pedido MESSIRVE2026*`,
      `🔢 Nº ${o.orderNum}`,
      ``,
      `*👤 ${o.userName}*`,
      `📧 ${o.userEmail}`,
      o.userPhone && `📱 ${o.userPhone}`,
      o.userDni && `DNI: ${o.userDni}`,
      o.userAddress && `📍 ${o.userAddress}`,
      o.userProvince && `Provincia: ${o.userProvince}`,
      `Envío: ${delivery === "retiro" ? "Retiro en mano" : "Envío a domicilio"}`,
      ``
    ];
    o.items.forEach(i => {
      const m = i.isProduct ? { emoji:"🎴" } : PRICE_META[i.type];
      ls.push(`${m?.emoji||"📦"} ${i.num} — ${i.name} · $${fmt(i.price)}`);
    });
    ls.push(`\n*💰 TOTAL: $${fmt(o.total)}*`);
    return encodeURIComponent(ls.filter(Boolean).join("\n"));
  };

  const finish = async () => {
    const ve = vP();
    if (Object.keys(ve).length) { setErrs(ve); return; }
    const o = await placeOrder({ type:delivery }, { ...quick, ...pro });
    setDone(o); setStep(4);
  };

  if (step === 4 && done) return (
    <div style={{ maxWidth:500, margin:"40px auto", padding:"14px" }}>
      <div style={{ background:C.card, border:`1px solid ${C.glow}44`, borderRadius:16, padding:"32px 24px", textAlign:"center" }}>
        <div style={{ fontSize:56, marginBottom:12 }}>🎉</div>
        <div style={{ fontSize:28, fontWeight:700, color:C.text, marginBottom:4 }}>¡Pedido enviado!</div>
        <div style={{
          background:`${C.glow}18`, border:`1px solid ${C.glow}44`,
          borderRadius:8, padding:"10px 20px", fontSize:22, fontWeight:700,
          color:C.glow, letterSpacing:3, margin:"12px 0"
        }}>#{done.orderNum}</div>
        <p style={{ color:C.muted, fontSize:13, marginBottom:20, lineHeight:1.6 }}>
          {done.userName} · ${fmt(done.total)}<br />
          Te contactamos para coordinar pago y envío.
        </p>
        <a
          href={`https://wa.me/${WA_NUM}?text=${buildWA(done)}`}
          target="_blank" rel="noreferrer"
          style={{
            display:"block", background:"#25D36618",
            border:`1px solid #25D36644`, color:"#25D366",
            borderRadius:8, padding:"13px 20px", fontSize:14,
            fontWeight:700, marginBottom:12
          }}
        >💬 Confirmar por WhatsApp</a>
        <button
          style={{ background:"none", border:"none", color:C.muted, fontSize:13, cursor:"pointer" }}
          onClick={() => setScreen("shop")}
        >Seguir buscando →</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth:540, margin:"0 auto", padding:"14px" }}>
      <BackBtn onClick={() => setScreen("cart")} label="Carrito" />

      {/* Steps */}
      <div style={{ display:"flex", gap:4, marginBottom:20, alignItems:"center" }}>
        {[["1","Contacto"],["2","Entrega"],["3","Finalizar"]].map(([n,l], i) => {
          const ac = step === i+1, dn = step > i+1;
          return (
            <div key={n} style={{ display:"flex", alignItems:"center", gap:3, flex:1 }}>
              <div style={{
                width:22, height:22, borderRadius:11,
                background: ac ? C.glow : dn ? C.glow+"44" : C.border,
                color: ac ? C.bg : dn ? C.glow : C.muted,
                fontSize:10, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0
              }}>{dn ? "✓" : n}</div>
              <div style={{ fontSize:10, color: ac ? C.glow : C.muted, flex:1 }}>{l}</div>
              {i < 2 && <div style={{ width:12, height:1, background:C.border }} />}
            </div>
          );
        })}
      </div>

      {expiry && (
        <div style={{ background:`${C.warn}15`, border:`1px solid ${C.warn}33`, borderRadius:8, padding:"8px 12px", marginBottom:12, fontSize:12 }}>
          Reserva activa: <CDown expiry={expiry} />
        </div>
      )}

      {step === 1 && (
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
          <div style={{ fontSize:17, fontWeight:700, color:C.text, marginBottom:4 }}>¿Cómo te llamamos?</div>
          <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Solo para identificar tu pedido</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
            {[["nombre","Nombre","Juan"],["apellido","Apellido","Pérez"]].map(([k,l,ph]) => (
              <Input key={k} label={l} placeholder={ph} value={quick[k]} error={errs[k]}
                onChange={e => { setQuick(p=>({...p,[k]:e.target.value})); setErrs(p=>{const n={...p};delete n[k];return n;}); }}
              />
            ))}
          </div>
          <div style={{ marginBottom:16 }}>
            <Input label="Email" type="email" placeholder="juan@email.com" value={quick.email} error={errs.email}
              onChange={e => { setQuick(p=>({...p,email:e.target.value})); setErrs(p=>{const n={...p};delete n.email;return n;}); }}
            />
          </div>
          <PrimaryBtn full onClick={() => { const e=vQ(); if(Object.keys(e).length){setErrs(e);return;} setUser(prev=>({...prev,...quick})); setStep(2); }}>
            Continuar →
          </PrimaryBtn>
        </div>
      )}

      {step === 2 && (
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
          <div style={{ fontSize:17, fontWeight:700, color:C.text, marginBottom:4 }}>¿Cómo recibís el pedido?</div>
          <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Hola <strong style={{ color:C.glow }}>{quick.nombre}</strong></div>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
            {[["retiro","🤝 Retiro en mano","Coordinamos por WhatsApp"],["envio","🚚 Envío a domicilio","Se acuerda costo y forma"]].map(([v,l,d]) => (
              <label key={v} style={{
                display:"flex", alignItems:"flex-start", gap:10, cursor:"pointer",
                padding:"12px 14px", borderRadius:10,
                border:`1.5px solid ${delivery===v ? C.glow : C.border}`,
                background: delivery===v ? `${C.glow}0A` : "transparent"
              }}>
                <input type="radio" name="del" checked={delivery===v} onChange={() => setDelivery(v)} style={{ accentColor:C.glow, marginTop:2 }}/>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:C.text }}>{l}</div>
                  <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>{d}</div>
                </div>
              </label>
            ))}
          </div>
          <PrimaryBtn full onClick={() => setStep(3)}>Continuar →</PrimaryBtn>
        </div>
      )}

      {step === 3 && (
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
          <div style={{ fontSize:17, fontWeight:700, color:C.text, marginBottom:4 }}>Datos finales</div>
          <div style={{ fontSize:13, color:C.muted, marginBottom:16 }}>
            {delivery === "envio" ? "Necesitamos tus datos para el envío" : "Solo un teléfono de contacto (opcional)"}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:16 }}>
            <Input label="Teléfono" placeholder="+54 11 1234-5678" value={pro.telefono} error={errs.tel}
              onChange={e => { setPro(p=>({...p,telefono:e.target.value})); setErrs(p=>{const n={...p};delete n.tel;return n;}); }}
            />
            {delivery === "envio" && <>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <Input label="DNI" placeholder="30123456" value={pro.dni} error={errs.dni}
                  onChange={e => { setPro(p=>({...p,dni:e.target.value})); setErrs(p=>{const n={...p};delete n.dni;return n;}); }}
                />
                <Input label="Código Postal" placeholder="1414" value={pro.codigoPostal} error={errs.cp}
                  onChange={e => { setPro(p=>({...p,codigoPostal:e.target.value})); setErrs(p=>{const n={...p};delete n.cp;return n;}); }}
                />
              </div>
              <Input label="Dirección" placeholder="Av. Corrientes 1234, 3B" value={pro.direccion} error={errs.dir}
                onChange={e => { setPro(p=>({...p,direccion:e.target.value})); setErrs(p=>{const n={...p};delete n.dir;return n;}); }}
              />
              <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                <label style={{ fontSize:11, fontWeight:600, color:C.muted, letterSpacing:.4 }}>Provincia</label>
                <select
                  value={pro.provincia}
                  onChange={e => { setPro(p=>({...p,provincia:e.target.value})); setErrs(p=>{const n={...p};delete n.prov;return n;}); }}
                  style={{ padding:"10px 12px", borderRadius:8, border:`1.5px solid ${errs.prov ? C.danger : C.border}`, background:C.card, color:C.text, fontSize:13, outline:"none" }}
                >
                  <option value="">Seleccioná...</option>
                  {PROVINCES_AR.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {errs.prov && <span style={{ fontSize:10, color:C.danger }}>⚠ {errs.prov}</span>}
              </div>
            </>}
          </div>

          {/* Resumen */}
          <div style={{ background:`${C.bg}`, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 12px", marginBottom:16 }}>
            <div style={{ fontSize:12, color:C.muted, marginBottom:5 }}>Resumen del pedido</div>
            <div style={{ fontSize:16, fontWeight:700, color:C.glow }}>${fmt(total)}</div>
            <div style={{ fontSize:11, color:C.muted }}>{entries.length} items · {delivery === "retiro" ? "Retiro en mano" : "Envío a domicilio"}</div>
          </div>

          <PrimaryBtn full onClick={finish}>Confirmar pedido →</PrimaryBtn>
        </div>
      )}
    </div>
  );
}

// ─── MINI CHART COMPONENTS ────────────────────────────────────────────────────
function MiniBar({ value, max, color, label, sublabel }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
        <span style={{ fontSize:11, fontWeight:600, color:C.text }}>{label}</span>
        <span style={{ fontSize:11, color:color || C.glow, fontWeight:700 }}>{sublabel}</span>
      </div>
      <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${pct}%`, background: color || C.glow, borderRadius:3, transition:"width .4s ease" }} />
      </div>
    </div>
  );
}

function DonutChart({ segments, size = 80 }) {
  // Simple SVG donut
  const total = segments.reduce((a, s) => a + s.value, 0);
  if (total === 0) return <div style={{ width:size, height:size, borderRadius:"50%", border:`4px solid ${C.border}` }} />;
  let offset = 0;
  const r = 28, cx = 40, cy = 40, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.border} strokeWidth={10} />
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const dash = pct * circ;
        const gap = circ - dash;
        const rot = offset * 360 - 90;
        offset += pct;
        return (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={seg.color} strokeWidth={10}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={0}
            transform={`rotate(${rot} ${cx} ${cy})`}
          />
        );
      })}
      <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="middle"
        fill={C.text} fontSize={13} fontWeight={700} fontFamily="Space Grotesk">
        {total}
      </text>
    </svg>
  );
}

function SparkLine({ data, color, height = 32 }) {
  if (!data || data.length < 2) return null;
  const max = Math.max(...data, 1);
  const w = 100, h = height;
  const pts = data.map((v, i) => `${(i/(data.length-1))*w},${h - (v/max)*h}`).join(" ");
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
function AdminPanel({ stock, prices, base, saveStock, savePrices, saveBase, orders, users, products, saveProducts, confirmOrder, setAdmin }) {
  const [tab, setTab] = useState("dashboard");
  const [paste, setPaste] = useState("");
  const [msg, setMsg] = useState("");

  // ── Métricas calculadas ──
  const paid = orders.filter(o => o.status === "pagado");
  const pending = orders.filter(o => o.status === "pendiente");
  const totalRev = paid.reduce((a, o) => a + o.total, 0);
  const pendingRev = pending.reduce((a, o) => a + o.total, 0);
  const avgOrder = paid.length ? Math.round(totalRev / paid.length) : 0;

  // Ventas por día (últimos 7 días)
  const last7 = Array.from({length:7}, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const key = fmtDate(d.getTime());
    return paid.filter(o => o.dayKey === key).reduce((a,o) => a+o.total, 0);
  });

  // Stock: análisis por tipo
  const allKeys = Object.keys(stock);
  const totalUnits = Object.values(stock).reduce((a, v) => a + v, 0);
  const conStock = allKeys.filter(k => stock[k] > 0).length;
  const sinStock = allKeys.filter(k => stock[k] === 0).length;

  // Stock por país (top 10)
  const stockByCountry = COUNTRIES.map(c => {
    const keys = allKeys.filter(k => k.startsWith(c.code+"_"));
    const units = keys.reduce((a, k) => a + (stock[k]||0), 0);
    return { code:c.code, flag:c.flag, name:c.name, units };
  }).filter(c => c.units > 0).sort((a,b) => b.units - a.units).slice(0, 10);

  const fwcUnits = ["s00","fwc1","fwc2","fwc3","fwc4","fwc5","fwc6","fwc7","fwc8","fwc9","fwc10","fwc11","fwc12","fwc13","fwc14","fwc15","fwc16","fwc17"]
    .reduce((a, k) => a + (stock[k]||0), 0);

  // Distribución tipo de figurita en stock
  const stockByType = {
    FWC:  fwcUnits,
    FOIL: allKeys.filter(k => k.match(/_1$/) && !["s00"].includes(k)).reduce((a,k)=>(a+stock[k]||0),0),
    PHOTO: allKeys.filter(k => k.match(/_2$/)).reduce((a,k)=>(a+(stock[k]||0)),0),
    TOP:  allKeys.filter(k => { const n=parseInt(k.split("_")[1]); return n>=3 && n<=5; }).reduce((a,k)=>(a+(stock[k]||0)),0),
    BASE: allKeys.filter(k => { const n=parseInt(k.split("_")[1]); return n>=6; }).reduce((a,k)=>(a+(stock[k]||0)),0),
  };

  // Valor total del stock
  const valorStock = allKeys.reduce((a, k) => {
    const p = prices[k] ?? base["BASE"] ?? 1000;
    return a + (stock[k]||0) * p;
  }, 0);

  // Items más vendidos
  const itemSales = {};
  paid.forEach(o => o.items?.forEach(i => {
    if (!itemSales[i.key]) itemSales[i.key] = { name:i.name, num:i.num, qty:0, rev:0 };
    itemSales[i.key].qty++;
    itemSales[i.key].rev += i.price;
  }));
  const topItems = Object.values(itemSales).sort((a,b) => b.rev - a.rev).slice(0, 5);

  const parsePaste = () => {
    const lines = paste.split("\n").map(l => l.trim()).filter(Boolean);
    const ns = { ...stock };
    let count = 0;
    lines.forEach(line => {
      const m = line.match(/^([A-Z0-9_]+)\s+(\d+)$/i);
      if (m) { ns[m[1].toUpperCase()] = parseInt(m[2]); count++; }
    });
    if (count) { saveStock(ns); setMsg(`✓ ${count} figuritas actualizadas`); setPaste(""); }
    else setMsg("⚠ Formato: ARG_1 5  (código espacio cantidad)");
  };

  const tabs = [
    ["dashboard","📊 Dashboard"],
    ["coleccion","🗂️ Colección"],
    ["pedidos","📋 Pedidos"],
    ["stock","📦 Stock"],
    ["precios","💰 Precios"],
  ];

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:F.sans }}>
      <GS />
      {/* Header */}
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"12px 16px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`${C.glow}18`, border:`1px solid ${C.glow}44`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>⚙️</div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, color:C.text, letterSpacing:-0.3 }}>MESSIRVE<span style={{ color:C.glow }}>2026</span> Admin</div>
            <div style={{ fontSize:10, color:C.muted }}>Panel de control</div>
          </div>
        </div>
        <button onClick={() => setAdmin(false)} style={{ background:`${C.danger}15`, border:`1px solid ${C.danger}40`, color:C.danger, borderRadius:7, padding:"6px 14px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
          ✕ Salir
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:`1px solid ${C.border}`, overflowX:"auto", background:C.surface }}>
        {tabs.map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)} style={{
            padding:"11px 16px", background:"none", border:"none",
            borderBottom:`2px solid ${tab===v ? C.glow : "transparent"}`,
            color: tab===v ? C.glow : C.muted,
            fontSize:11, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", letterSpacing:.3
          }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"16px 14px" }}>

        {/* ── DASHBOARD ── */}
        {tab === "dashboard" && (
          <div>
            {/* KPIs */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8, marginBottom:16 }}>
              {[
                { v:"$"+fmt(totalRev), l:"Ingresos confirmados", col:C.glow, icon:"💰" },
                { v:"$"+fmt(pendingRev), l:"Pendiente de cobro", col:C.warn, icon:"⏳" },
                { v:orders.length, l:"Pedidos totales", col:C.blue, icon:"📋" },
                { v:"$"+fmt(avgOrder), l:"Ticket promedio", col:C.purple, icon:"📈" },
              ].map(({v,l,col,icon}) => (
                <div key={l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:"12px 14px" }}>
                  <div style={{ fontSize:10, color:C.muted, marginBottom:3 }}>{icon} {l}</div>
                  <div style={{ fontSize:20, fontWeight:700, color:col }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Ventas últimos 7 días */}
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 16px", marginBottom:12 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:2 }}>📈 Ventas — últimos 7 días</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:10 }}>
                Total: <span style={{ color:C.glow, fontWeight:700 }}>${fmt(last7.reduce((a,v)=>a+v,0))}</span>
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:3, height:60 }}>
                {last7.map((v, i) => {
                  const max = Math.max(...last7, 1);
                  const h = Math.max(4, (v/max)*56);
                  const d = new Date(); d.setDate(d.getDate()-(6-i));
                  const day = ["D","L","M","X","J","V","S"][d.getDay()];
                  return (
                    <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                      <div style={{ width:"100%", height:h, background:v>0?`${C.glow}88`:C.border, borderRadius:"3px 3px 0 0", transition:"height .3s" }} />
                      <div style={{ fontSize:9, color:C.muted }}>{day}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top items vendidos */}
            {topItems.length > 0 && (
              <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 16px", marginBottom:12 }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:12 }}>🏆 Más vendidos</div>
                {topItems.map((item, i) => (
                  <MiniBar key={item.num} value={item.rev} max={topItems[0]?.rev||1}
                    color={[C.glow, C.blue, C.purple, C.warn, C.muted][i]}
                    label={`${item.num} ${item.name}`}
                    sublabel={`${item.qty}u · $${fmt(item.rev)}`}
                  />
                ))}
              </div>
            )}

            {/* Pedidos pendientes */}
            {pending.length > 0 && (
              <div style={{ background:C.card, border:`1px solid ${C.warn}33`, borderRadius:12, padding:"14px 16px" }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.warn, marginBottom:10 }}>⏳ Pendientes ({pending.length})</div>
                {pending.slice(-5).reverse().map(o => (
                  <div key={o.id} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 0", borderBottom:`1px solid ${C.border}`, flexWrap:"wrap" }}>
                    <Badge color={C.warn}>#{o.orderNum}</Badge>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{o.userName}</div>
                      <div style={{ fontSize:10, color:C.muted }}>{fmtDate(o.createdAt)} · {o.items?.length} items</div>
                    </div>
                    <div style={{ fontWeight:700, color:C.glow, fontSize:13 }}>${fmt(o.total)}</div>
                    <button onClick={() => confirmOrder(o.id)} style={{ background:`${C.glow}18`, border:`1px solid ${C.glow}44`, color:C.glow, borderRadius:7, padding:"5px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                      ✓ Cobrado
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── COLECCIÓN ── */}
        {tab === "coleccion" && (
          <div>
            {/* Resumen general */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8, marginBottom:16 }}>
              {[
                { v:fmt(totalUnits), l:"Figuritas en stock", col:C.glow, icon:"🃏" },
                { v:"$"+fmt(valorStock), l:"Valor total del stock", col:C.blue, icon:"💎" },
                { v:conStock, l:"Códigos con stock", col:C.purple, icon:"✅" },
                { v:sinStock, l:"Códigos sin stock", col:C.danger, icon:"❌" },
              ].map(({v,l,col,icon}) => (
                <div key={l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:"12px 14px" }}>
                  <div style={{ fontSize:10, color:C.muted, marginBottom:3 }}>{icon} {l}</div>
                  <div style={{ fontSize:20, fontWeight:700, color:col }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Distribución por tipo con donut */}
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 16px", marginBottom:12 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:14 }}>🗂️ Distribución por tipo</div>
              <div style={{ display:"flex", gap:16, alignItems:"center", flexWrap:"wrap" }}>
                <DonutChart size={90} segments={[
                  { value:stockByType.FWC,   color:C.gold   },
                  { value:stockByType.FOIL,  color:C.blue   },
                  { value:stockByType.PHOTO, color:C.glow   },
                  { value:stockByType.TOP,   color:C.purple },
                  { value:stockByType.BASE,  color:C.muted  },
                ]} />
                <div style={{ flex:1 }}>
                  {Object.entries(stockByType).map(([k, v]) => {
                    const m = PRICE_META[k];
                    const col2 = {FWC:C.gold,FOIL:C.blue,PHOTO:C.glow,TOP:C.purple,BASE:C.muted}[k];
                    return (
                      <div key={k} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                        <div style={{ width:8, height:8, borderRadius:2, background:col2, flexShrink:0 }} />
                        <span style={{ fontSize:11, color:C.text, flex:1 }}>{m?.emoji} {m?.label}</span>
                        <span style={{ fontSize:11, fontWeight:700, color:col2 }}>{fmt(v)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top países por stock */}
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 16px", marginBottom:12 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:12 }}>🌍 Top selecciones por unidades</div>
              {stockByCountry.length === 0 ? (
                <div style={{ color:C.muted, fontSize:12 }}>Cargá stock para ver el análisis</div>
              ) : stockByCountry.map((c, i) => (
                <MiniBar key={c.code}
                  value={c.units} max={stockByCountry[0].units}
                  color={[C.glow,C.blue,C.purple,C.warn,C.gold][i%5]}
                  label={`${c.flag} ${c.name}`}
                  sublabel={`${fmt(c.units)} u`}
                />
              ))}
              {fwcUnits > 0 && (
                <MiniBar value={fwcUnits} max={stockByCountry[0]?.units||fwcUnits}
                  color={C.gold} label="🌟 FWC Especiales" sublabel={`${fmt(fwcUnits)} u`} />
              )}
            </div>

            {/* Precios promedio por tipo */}
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px 16px" }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.text, marginBottom:12 }}>💰 Precios actuales por categoría</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:8 }}>
                {Object.entries(base).map(([k, v]) => {
                  const m = PRICE_META[k];
                  const col2 = {FWC:C.gold,FOIL:C.blue,PHOTO:C.glow,TOP:C.purple,BASE:C.muted}[k];
                  return (
                    <div key={k} style={{ background:C.bg, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 12px" }}>
                      <div style={{ fontSize:10, color:C.muted, marginBottom:3 }}>{m?.emoji} {m?.label}</div>
                      <div style={{ fontSize:16, fontWeight:700, color:col2 }}>${fmt(v)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── PEDIDOS ── */}
        {tab === "pedidos" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.text }}>{orders.length} pedidos</div>
              <div style={{ fontSize:12, color:C.glow, fontWeight:600 }}>Total cobrado: ${fmt(totalRev)}</div>
            </div>
            {orders.length === 0 ? (
              <div style={{ textAlign:"center", padding:"40px 20px", color:C.muted }}>
                <div style={{ fontSize:40, marginBottom:12 }}>📋</div>
                <div>Sin pedidos aún</div>
              </div>
            ) : [...orders].reverse().map(o => (
              <div key={o.id} style={{ background:C.card, border:`1px solid ${o.status==="pagado" ? C.glow+"33" : C.border}`, borderRadius:10, padding:"12px 14px", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:5 }}>
                  <Badge color={o.status==="pagado" ? C.glow : C.warn}>#{o.orderNum}</Badge>
                  <span style={{ fontSize:13, fontWeight:600, color:C.text }}>{o.userName}</span>
                  <span style={{ fontSize:11, color:C.muted }}>{fmtDate(o.createdAt)}</span>
                  <span style={{ marginLeft:"auto", fontWeight:700, color:C.glow }}>${fmt(o.total)}</span>
                </div>
                <div style={{ fontSize:11, color:C.muted, marginBottom:o.status!=="pagado"?8:0 }}>
                  {o.items?.map(i => i.num).join(" · ")} · {o.items?.length} items
                </div>
                {o.status !== "pagado" && (
                  <button onClick={() => confirmOrder(o.id)} style={{ background:`${C.glow}18`, border:`1px solid ${C.glow}44`, color:C.glow, borderRadius:6, padding:"5px 14px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                    ✓ Marcar como pagado
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── STOCK ── */}
        {tab === "stock" && (
          <div>
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:16, marginBottom:16 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.text, marginBottom:4 }}>Cargar stock masivo</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:12 }}>
                Un código por línea: <code style={{ color:C.glow, background:`${C.glow}10`, padding:"1px 6px", borderRadius:4 }}>ARG_1 5</code>
              </div>
              <textarea
                value={paste} onChange={e => setPaste(e.target.value)}
                placeholder={"ARG_1 5\nARG_2 3\nMEX_1 8\nfwc1 2"}
                rows={6}
                style={{ width:"100%", padding:"10px 12px", borderRadius:8, border:`1.5px solid ${C.border}`, background:C.bg, color:C.text, fontSize:12, fontFamily:"monospace", resize:"vertical", outline:"none" }}
              />
              <div style={{ display:"flex", gap:10, alignItems:"center", marginTop:10 }}>
                <PrimaryBtn onClick={parsePaste}>Cargar stock</PrimaryBtn>
                <button onClick={() => { saveStock({}); setMsg("Stock borrado"); }} style={{ background:`${C.danger}15`, border:`1px solid ${C.danger}40`, color:C.danger, borderRadius:7, padding:"8px 14px", fontSize:12, fontWeight:600, cursor:"pointer" }}>
                  Borrar todo
                </button>
                {msg && <span style={{ fontSize:11, color:C.glow }}>{msg}</span>}
              </div>
            </div>

            <div style={{ fontSize:12, color:C.muted, marginBottom:10 }}>
              {Object.keys(stock).length} códigos · {fmt(totalUnits)} unidades totales
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:5 }}>
              {Object.entries(stock).sort(([a],[b]) => a.localeCompare(b)).map(([k,v]) => (
                <div key={k} style={{ background:C.card, border:`1px solid ${v>0?C.border:C.danger+"33"}`, borderRadius:8, padding:"8px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:11, fontWeight:600, color:C.text }}>{k}</span>
                  <input
                    type="number" value={v} min={0}
                    onChange={e => saveStock({ ...stock, [k]: Math.max(0, parseInt(e.target.value)||0) })}
                    style={{ width:40, background:"none", border:"none", color: v>0?C.glow:C.danger, fontSize:14, fontWeight:700, textAlign:"right", outline:"none" }}
                  />
                </div>
              ))}
              {Object.keys(stock).length === 0 && (
                <div style={{ gridColumn:"1/-1", textAlign:"center", color:C.muted, padding:30, fontSize:13 }}>
                  Sin stock cargado — pegá tu lista arriba
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── PRECIOS ── */}
        {tab === "precios" && (
          <div>
            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:16, marginBottom:16 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.text, marginBottom:4 }}>Precios base por categoría</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:14 }}>Se aplican cuando no hay precio especial definido</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:10 }}>
                {Object.entries(base).map(([k,v]) => {
                  const m = PRICE_META[k];
                  const col2 = {FWC:C.gold,FOIL:C.blue,PHOTO:C.glow,TOP:C.purple,BASE:C.muted}[k];
                  return (
                    <div key={k} style={{ display:"flex", flexDirection:"column", gap:4 }}>
                      <label style={{ fontSize:10, color:C.muted }}>{m?.emoji} {m?.label}</label>
                      <div style={{ display:"flex", alignItems:"center", gap:4, background:C.bg, border:`1.5px solid ${C.border}`, borderRadius:8, padding:"6px 10px" }}>
                        <span style={{ color:C.muted, fontSize:12 }}>$</span>
                        <input type="number" value={v}
                          onChange={e => saveBase({ ...base, [k]: Number(e.target.value) })}
                          style={{ flex:1, background:"none", border:"none", color:col2, fontSize:15, fontWeight:700, outline:"none", width:"100%" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:16 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.text, marginBottom:4 }}>Precios especiales por figurita</div>
              <div style={{ fontSize:11, color:C.muted, marginBottom:14 }}>Messi, Mbappé, FWC y otros — tienen precio propio</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:8 }}>
                {Object.entries(prices).sort(([a],[b]) => prices[b]-prices[a]).map(([k,v]) => (
                  <div key={k} style={{ display:"flex", flexDirection:"column", gap:3 }}>
                    <label style={{ fontSize:10, color:C.muted, fontWeight:600 }}>{k}</label>
                    <div style={{ display:"flex", alignItems:"center", gap:4, background:C.bg, border:`1.5px solid ${C.border}`, borderRadius:8, padding:"6px 10px" }}>
                      <span style={{ color:C.muted, fontSize:12 }}>$</span>
                      <input type="number" value={v}
                        onChange={e => savePrices({ ...prices, [k]: Number(e.target.value) })}
                        style={{ flex:1, background:"none", border:"none", color:C.gold, fontSize:13, fontWeight:700, outline:"none", width:"100%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ─── LOGIN ADMIN ──────────────────────────────────────────────────────────────
function AdminLoginScreen({ setAdmin, setScreen }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  return (
    <div style={{ maxWidth:400, margin:"80px auto", padding:14 }}>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:28 }}>
        <div style={{ textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:36 }}>⚙️</div>
          <div style={{ fontSize:18, fontWeight:700, color:C.text }}>Admin</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:14 }}>
          <Input label="Usuario" value={u} onChange={e => setU(e.target.value)} placeholder="usuario" />
          <Input label="Contraseña" type="password" value={p} onChange={e => setP(e.target.value)} placeholder="••••••" />
        </div>
        {err && <div style={{ color:C.danger, fontSize:12, marginBottom:10 }}>⚠ {err}</div>}
        <PrimaryBtn full onClick={() => {
          if (u === ADMIN_USER && p === ADMIN_PW) { setAdmin(true); }
          else setErr("Credenciales incorrectas");
        }}>Ingresar</PrimaryBtn>
        <button onClick={() => setScreen("home")} style={{ width:"100%", background:"none", border:"none", color:C.muted, fontSize:12, cursor:"pointer", marginTop:12 }}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ screen, setScreen, cartCount, setAdmin, admin }) {
  if (admin) return null;
  const navItems = [
    { id:"home",       icon:"🏠", label:"Inicio" },
    { id:"shop",       icon:"⚽", label:"Figuritas" },
    { id:"collection", icon:"📋", label:"Mi álbum" },
    { id:"products",   icon:"📦", label:"Lotes" },
    { id:"cart",       icon:"🛒", label: cartCount > 0 ? `🛒 ${cartCount}` : "Carrito" },
  ];

  return (
    <>
      {/* Top bar */}
      <header style={{
        background:`${C.surface}F0`, backdropFilter:"blur(10px)",
        borderBottom:`1px solid ${C.border}`,
        padding:"10px 16px", position:"sticky", top:0, zIndex:200,
        display:"flex", alignItems:"center", justifyContent:"space-between"
      }}>
        <button onClick={() => setScreen("home")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:22 }}>⚽</span>
          <div>
            <div style={{ fontWeight:700, fontSize:16, color:C.text, letterSpacing:-0.5, lineHeight:1 }}>
              Messi<span style={{ color:C.glow }}>RVE</span>2026
            </div>
            <div style={{ fontSize:9, color:C.muted }}>Figuritas Panini · Mundial FIFA</div>
          </div>
        </button>
        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
          {cartCount > 0 && (
            <button onClick={() => setScreen("cart")} style={{
              background:`${C.glow}18`, border:`1px solid ${C.glow}44`,
              color:C.glow, borderRadius:20, padding:"5px 12px",
              fontSize:12, fontWeight:700, cursor:"pointer"
            }}>🛒 {cartCount}</button>
          )}
          <button onClick={() => setScreen("admin-login")} style={{ background:"none", border:`1px solid ${C.border}`, color:C.muted, borderRadius:8, padding:"5px 10px", fontSize:11, cursor:"pointer" }}>
            ⚙️
          </button>
        </div>
      </header>

      {/* Bottom nav */}
      <nav style={{
        position:"fixed", bottom:0, left:0, right:0,
        background:`${C.surface}F5`, backdropFilter:"blur(12px)",
        borderTop:`1px solid ${C.border}`, zIndex:201,
        display:"flex", justifyContent:"space-around", padding:"6px 0 8px"
      }}>
        {navItems.map(item => {
          const active = screen === item.id;
          return (
            <button key={item.id} onClick={() => setScreen(item.id)} style={{
              background:"none", border:"none", cursor:"pointer",
              display:"flex", flexDirection:"column", alignItems:"center", gap:2,
              padding:"4px 10px", borderRadius:8,
              color: active ? C.glow : C.muted, flex:1
            }}>
              <span style={{ fontSize:18 }}>{item.icon}</span>
              <span style={{ fontSize:9, fontWeight: active ? 700 : 400 }}>{item.label}</span>
              {active && <div style={{ width:16, height:2, background:C.glow, borderRadius:1 }} />}
            </button>
          );
        })}
      </nav>
    </>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [stock, setStock] = useState({});
  const [prices, setPrices] = useState({ ...SPECIAL_PRICES_INIT });
  const [base, setBase] = useState({ ...DEFAULT_PRICES });
  const [res, setRes] = useState({});
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [oc, setOc] = useState(1);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [loaded, setLoaded] = useState(false);
  const [cart, setCart] = useState({});
  const [selC, setSelC] = useState(null);
  const [expiry, setExpiry] = useState(null);
  const tmr = useRef(null);

  useEffect(() => {
    async function load() {
      try {
        const ks = ["stk","prc","bprc","res","usr","ord","oc","prods"];
        const rs = await Promise.all(ks.map(k => window.storage?.get("mw26_"+k, true).catch(() => null)));
        const p = (r, fb) => { try { return r?.value ? JSON.parse(r.value) : fb; } catch { return fb; } };
        setStock(p(rs[0], {})); setPrices(p(rs[1], { ...SPECIAL_PRICES_INIT })); setBase(p(rs[2], { ...DEFAULT_PRICES }));
        const rv = p(rs[3], {}), now = Date.now();
        setRes(Object.fromEntries(Object.entries(rv).filter(([,v]) => v.expiresAt > now)));
        setUsers(p(rs[4], [])); setOrders(p(rs[5], [])); setOc(p(rs[6], 1)); setProducts(p(rs[7], DEFAULT_PRODUCTS));
      } catch (e) {}
      setLoaded(true);
    }
    load();
    const iv = setInterval(load, 12000);
    return () => clearInterval(iv);
  }, []);

  const sv = (k, v, set) => { set(v); window.storage?.set("mw26_"+k, JSON.stringify(v), true).catch(() => {}); };
  const getP = (s) => {
    if (s._isProduct) return s.price;
    return prices[s.key] ?? base[s.type] ?? DEFAULT_PRICES[s.type];
  };
  const getAvail = (key) => {
    const tot = stock[key] || 0;
    const now = Date.now();
    const reserved = Object.values(res).filter(r => r.key === key && r.expiresAt > now && (!user || r.userId !== user.id)).length;
    return Math.max(0, tot - reserved);
  };

  const startRes = async (keys) => {
    if (!user) return;
    const exp = Date.now() + RES_MINS * 60000;
    const nr = { ...res };
    keys.forEach(k => { nr[`${user.id}_${k}`] = { key:k, userId:user.id, expiresAt:exp }; });
    sv("res", nr, setRes); setExpiry(exp);
    if (tmr.current) clearTimeout(tmr.current);
    tmr.current = setTimeout(() => { setCart({}); setExpiry(null); setScreen("shop"); }, RES_MINS * 60000);
  };
  const releaseRes = async () => {
    if (!user) return;
    const nr = Object.fromEntries(Object.entries(res).filter(([k]) => !k.startsWith(user.id+"_")));
    sv("res", nr, setRes); if (tmr.current) clearTimeout(tmr.current); setExpiry(null);
  };
  const placeOrder = async (delivery, fp) => {
    const items = Object.values(cart).map(s => ({
      key:s.key, num:s.num||s.id, name:s.name, type:s.type||"PROD",
      price:getP(s), isProduct:!!s._isProduct,
      countryName: s._isProduct ? null : COUNTRIES.find(c => s.key?.startsWith(c.code+"_"))?.name || "FWC"
    }));
    const total = items.reduce((a, i) => a + i.price, 0);
    const order = {
      orderNum:padOrder(oc), id:Date.now().toString(36).toUpperCase(),
      userId:user?.id||"g", userName:`${fp?.nombre||user?.nombre||""} ${fp?.apellido||user?.apellido||""}`.trim(),
      userEmail:fp?.email||user?.email||"", userPhone:fp?.telefono||"", userDni:fp?.dni||"",
      userAddress:fp?.direccion ? `${fp.direccion}, CP ${fp.codigoPostal}` : "",
      userProvince:fp?.provincia||"", items, total, delivery, status:"pendiente",
      createdAt:Date.now(), week:getWeek(Date.now()), monthKey:getMonthKey(Date.now()),
      yearKey:getYearKey(Date.now()), dayKey:fmtDate(Date.now())
    };
    sv("ord", [...orders, order], setOrders); sv("oc", oc+1, setOc);
    if (fp) {
      const nu = { ...fp, id:user?.id||Date.now().toString(36), registeredAt:Date.now() };
      setUser(nu);
      if (!users.find(u => u.email === nu.email)) sv("usr", [...users, nu], setUsers);
    }
    setCart({}); return order;
  };
  const confirmOrder = async (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || order.status === "pagado") return;
    const ns = { ...stock }; const np = [...products];
    order.items.forEach(i => {
      if (i.isProduct) { const pi = np.findIndex(p => p.id === i.key); if (pi >= 0) np[pi] = { ...np[pi], stock:Math.max(0,(np[pi].stock||0)-1) }; }
      else { ns[i.key] = Math.max(0, (ns[i.key]||0) - 1); }
    });
    sv("stk", ns, setStock); sv("prods", np, setProducts);
    sv("ord", orders.map(o => o.id === orderId ? { ...o, status:"pagado", paidAt:Date.now() } : o), setOrders);
  };

  const cartCount = Object.keys(cart).length;

  const p = {
    screen, setScreen, user, setUser, admin, setAdmin,
    stock, prices, base,
    saveStock:(v) => sv("stk",v,setStock),
    savePrices:(v) => sv("prc",v,setPrices),
    saveBase:(v) => sv("bprc",v,setBase),
    res, cart, setCart, selC, setSelC, expiry,
    startRes, releaseRes, placeOrder, confirmOrder,
    users, saveUsers:(v) => sv("usr",v,setUsers),
    orders, getP, getAvail, loaded, products,
    saveProducts:(v) => sv("prods",v,setProducts)
  };

  if (!loaded) return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh", background:C.bg, gap:16, fontFamily:F.sans }}>
      <GS />
      <div style={{ width:40, height:40, border:`3px solid ${C.border}`, borderTop:`3px solid ${C.glow}`, borderRadius:"50%", animation:"spin 1s linear infinite" }} />
      <div style={{ color:C.muted, fontSize:13, letterSpacing:.5 }}>Cargando...</div>
    </div>
  );

  if (admin) return (
    <div style={{ fontFamily:F.sans }}>
      <GS />
      <AdminPanel {...p} />
    </div>
  );

  return (
    <div style={{ fontFamily:F.sans, background:C.bg, minHeight:"100vh", paddingBottom:72, paddingTop:52 }}>
      <GS />
      <Navbar screen={screen} setScreen={setScreen} cartCount={cartCount} setAdmin={setAdmin} admin={admin} />

      {screen === "home"         && <HomeScreen {...p} />}
      {screen === "shop"         && <ShopScreen {...p} />}
      {screen === "country"      && selC && <CountryScreen {...p} />}
      {screen === "fwc"          && <FWCScreen {...p} />}
      {screen === "products"     && <ProductsScreen {...p} />}
      {screen === "cart"         && <CartScreen {...p} />}
      {screen === "checkout"     && <CheckoutScreen {...p} />}
      {screen === "collection"   && <CollectionScreen user={user} setScreen={setScreen} />}
      {screen === "admin-login"  && <AdminLoginScreen setAdmin={setAdmin} setScreen={setScreen} />}
    </div>
  );
}

  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
  </script>
</body>
</html>
