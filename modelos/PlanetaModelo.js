let planetas = [
  {
    id: 1,
    nombre: "Mercurio",
    tipo: "Planeta Terrestre",
    diametroKm: 4879,
    distanciaSOLmillKm: 57.9,
    lunas: 0,
    tieneAnillos: false,
    descripcion: "El planeta más pequeño y cercano al Sol del sistema solar.",
  },
  {
    id: 2,
    nombre: "Venus",
    tipo: "Planeta Terrestre",
    diametroKm: 12104,
    distanciaSOLmillKm: 108.2,
    lunas: 0,
    tieneAnillos: false,
    descripcion:
      "El planeta más caliente del sistema solar con una densa atmósfera de CO2.",
  },
  {
    id: 3,
    nombre: "Tierra",
    tipo: "Planeta Terrestre",
    diametroKm: 12756,
    distanciaSOLmillKm: 149.6,
    lunas: 1,
    tieneAnillos: false,
    descripcion:
      "El único planeta conocido con vida. Cubre 71% de su superficie con agua.",
  },
  {
    id: 4,
    nombre: "Marte",
    tipo: "Planeta Terrestre",
    diametroKm: 6792,
    distanciaSOLmillKm: 227.9,
    lunas: 2,
    tieneAnillos: false,
    descripcion:
      "El planeta rojo, con el volcán más alto del sistema solar: el Olympus Mons.",
  },
  {
    id: 5,
    nombre: "Júpiter",
    tipo: "Planeta Gaseoso",
    diametroKm: 142984,
    distanciaSOLmillKm: 778.6,
    lunas: 95,
    tieneAnillos: true,
    descripcion:
      "El planeta más grande del sistema solar. Su Gran Mancha Roja es una tormenta que dura siglos.",
  },
  {
    id: 6,
    nombre: "Saturno",
    tipo: "Planeta Gaseoso",
    diametroKm: 120536,
    distanciaSOLmillKm: 1433.5,
    lunas: 146,
    tieneAnillos: true,
    descripcion:
      "Famoso por su espectacular sistema de anillos compuesto de hielo y roca.",
  },
  {
    id: 7,
    nombre: "Urano",
    tipo: "Planeta de Hielo",
    diametroKm: 51118,
    distanciaSOLmillKm: 2872.5,
    lunas: 28,
    tieneAnillos: true,
    descripcion:
      "Rota sobre su lado con una inclinación axial de 98 grados. Color azul-verdoso.",
  },
  {
    id: 8,
    nombre: "Neptuno",
    tipo: "Planeta de Hielo",
    diametroKm: 49528,
    distanciaSOLmillKm: 4495.1,
    lunas: 16,
    tieneAnillos: true,
    descripcion:
      "El planeta más lejano del Sol. Tiene los vientos más veloces del sistema solar.",
  },
];

function generarId() {
  return planetas.length ? Math.max(...planetas.map((p) => p.id)) + 1 : 1;
}

export { planetas, generarId };
