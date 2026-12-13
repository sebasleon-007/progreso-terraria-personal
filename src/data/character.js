const accessory = (name, wikiTitle = name.replaceAll(" ", "_")) => ({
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

export const character = {
  equipment: [
    { label: "Accesorios Melee", groups: meleeAccessories },
    { label: "Accesorios Ranged", groups: rangedAccessories },
    { label: "Accesorios Summoner", groups: summonerAccessories },
    { label: "Armas", value: "Pendiente" },
  ],
  classes: [
    { name: "Melee", slug: "melee", armor: "Solar Flare", image: `${import.meta.env.BASE_URL}images/armor/solar-flare.png`, accessoryGroups: meleeAccessories },
    { name: "Ranged", slug: "ranged", armor: "Vortex", image: `${import.meta.env.BASE_URL}images/armor/vortex.png`, accessoryGroups: rangedAccessories },
    { name: "Summoner", slug: "summoner", armor: "Stardust", image: `${import.meta.env.BASE_URL}images/armor/stardust.png`, accessoryGroups: summonerAccessories },
  ],
};