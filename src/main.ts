import "./style.css";

interface Grupo {
  name: string;
  fundationYear: number;
  active: boolean;
  gender: string;
}

// Muscic gender
const popRock = "🎵 Pop Rock";
const rock = "🎸 Rock";
const hardRock = "🤘 Hard Rock";
const classic = "🎼 Clásica";

// Estilos
const titleStyle =
  "font-weight: bold; font-size: 18px; background-color: green";
const emptyStyle = " ";

const grupoA: Grupo = {
  name: "The Beatles",
  fundationYear: 1960,
  active: true,
  gender: popRock,
};
const grupoB: Grupo = {
  name: "Queen",
  fundationYear: 1970,
  active: false,
  gender: rock,
};
const grupoC: Grupo = {
  name: "AC/DC",
  fundationYear: 1973,
  active: true,
  gender: hardRock,
};
const grupoD: Grupo = {
  name: "Ludwig van Beethoven",
  fundationYear: 1770,
  active: false,
  gender: classic,
};
const grupoE: Grupo = {
  name: "The Rolling Stones",
  fundationYear: 1962,
  active: true,
  gender: rock,
};

console.log(
  `%c${grupoA.name}%c / ${grupoA.fundationYear} / Activo: ${grupoA.active} / ${grupoA.gender}`,
  titleStyle,
  emptyStyle
);

console.log(
  `%c${grupoB.name}%c / ${grupoB.fundationYear} / Activo: ${grupoB.active} / ${grupoB.gender}`,
  titleStyle,
  emptyStyle
);

console.log(
  `%c${grupoC.name}%c / ${grupoC.fundationYear} / Activo: ${grupoC.active} / ${grupoC.gender}`,
  titleStyle,
  emptyStyle
);

console.log(
  `%c${grupoD.name}%c / ${grupoD.fundationYear} / Activo: ${grupoD.active} / ${grupoD.gender}`,
  titleStyle,
  emptyStyle
);

console.log(
  `%c${grupoE.name}%c / ${grupoE.fundationYear} / Activo: ${grupoE.active} / ${grupoE.gender}`,
  titleStyle,
  emptyStyle
);
