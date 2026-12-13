const accessory = (name, wikiTitle = name.replaceAll(" ", "_")) => ({
  name,
  wikiUrl: `https://terraria.wiki.gg/wiki/${encodeURIComponent(wikiTitle)}`,
});

const weapon = (name, wikiTitle = name.replaceAll(" ", "_")) => ({
  name,
  wikiUrl: `https://terraria.wiki.gg/wiki/${encodeURIComponent(wikiTitle)}`,
});

const rangedAccessories = [
  {
    title: "Otros accesorios de clase",
    items: [
      accessory("Ranger Emblem"),
      accessory("Phoenix Quiver"),
      accessory("Seraph Necklace"),
    ],
  },
  {
    title: "Esenciales",
    items: [
      accessory("Recon Scope"),
      accessory("Sniper Scope"),
      accessory("Chaos Cylinder"),
    ],
  },
  {
    title: "Opcionales",
    items: [
      accessory("Celestial Starboard"),
      accessory("Master Ninja Gear"),
      accessory("Soaring Insignia"),
    ],
  },
];

const summonerAccessories = [
  {
    title: "Enfoque en centinelas",
    items: [
      accessory("OOA Acc.", "Old_One's_Army"),
      accessory("Templar's Sling"),
    ],
  },
  {
    title: "Enfoque en látigos",
    items: [accessory("Twilight Grasp")],
  },
  {
    title: "Esenciales",
    items: [
      accessory("Pygmy Necklace"),
      accessory("Papyrus Scarab"),
      accessory("Necromantic Scroll"),
      accessory("Ouroboros Ring"),
    ],
  },
  {
    title: "Opcionales",
    items: [
      accessory("Celestial Starboard"),
      accessory("Master Ninja Gear"),
      accessory("Celestial Shell"),
      accessory("Brain of Confusion"),
    ],
  },
];

const meleeAccessories = [
  {
    title: "Si usas yoyó",
    items: [accessory("Magic Yoyo Bag")],
  },
  {
    title: "Esenciales",
    items: [
      accessory("Warrior Emblem"),
      accessory("Fire Gauntlet"),
      accessory("Mechanical Glove"),
      accessory("Berserker's Glove"),
    ],
  },
  {
    title: "Opcionales",
    items: [
      accessory("Celestial Starboard"),
      accessory("Ankh Shield"),
    ],
  },
];

const meleeWeapons = [
  {
    title: "Mejores",
    items: [
      weapon("Zenith"),
      weapon("True Copper Shortsword"),
      weapon("Vampire Knives"),
    ],
  },
  {
    title: "Buenas opciones",
    items: [
      weapon("Meowmere"),
      weapon("Star Wrath"),
      weapon("Terrarian"),
      weapon("Solar Eruption"),
    ],
  },
];

const rangedWeapons = [
  {
    title: "Mejores",
    items: [
      weapon("S.D.M.G.", "S.D.M.G."),
      weapon("Phantasm"),
      weapon("Celebration Mk2", "Celebration_Mk2"),
    ],
  },
  {
    title: "Buenas opciones",
    items: [
      weapon("Vortex Beater"),
      weapon("Snowman Cannon"),
      weapon("Eventide"),
    ],
  },
];

const summonerWeapons = [
  {
    title: "Invocaciones · Mejores",
    items: [
      weapon("Stardust Dragon Staff"),
      weapon("Terraprisma"),
      weapon("Stardust Cell Staff"),
    ],
  },
  {
    title: "Látigos · Mejor",
    items: [weapon("Possession")],
  },
  {
    title: "Látigos · Buenas opciones",
    items: [
      weapon("Constellation"),
      weapon("Dark Harvest"),
      weapon("Firecracker"),
    ],
  },
  {
    title: "Centinelas · Mejores",
    items: [
      weapon("Lunar Portal Staff"),
      weapon("Rainbow Crystal Staff"),
    ],
  },
];

const equipmentAccessories = Array.from(
  new Map(
    [meleeAccessories, rangedAccessories, summonerAccessories]
      .flatMap((groups) => groups.flatMap((group) => group.items))
      .map((item) => [item.name, item]),
  ).values(),
);

const equipmentWeapons = Array.from(
  new Map(
    [meleeWeapons, rangedWeapons, summonerWeapons]
      .flatMap((groups) => groups.flatMap((group) => group.items))
      .map((item) => [item.name, item]),
  ).values(),
);

export const character = {
  equipment: [
    { label: "Accesorios", items: equipmentAccessories },
    { label: "Armas", items: equipmentWeapons },
  ],
  classes: [
    { name: "Melee", slug: "melee", armor: "Solar Flare", image: `${import.meta.env.BASE_URL}images/armor/solar-flare.png`, accessoryGroups: meleeAccessories, weaponGroups: meleeWeapons },
    { name: "Ranged", slug: "ranged", armor: "Vortex", image: `${import.meta.env.BASE_URL}images/armor/vortex.png`, accessoryGroups: rangedAccessories, weaponGroups: rangedWeapons },
    { name: "Summoner", slug: "summoner", armor: "Stardust", image: `${import.meta.env.BASE_URL}images/armor/stardust.png`, accessoryGroups: summonerAccessories, weaponGroups: summonerWeapons },
  ],
};