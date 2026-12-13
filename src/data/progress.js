const sprite = (file) => `${import.meta.env.BASE_URL}images/items/${file}.png`;
const bossSprite = (file) => `${import.meta.env.BASE_URL}images/bosses/${file}.png`;
const item = (id, name, file) => ({ id, name, image: sprite(file) });
const recipe = (
  id,
  name,
  file,
  ingredients,
  { progressId = id, info = "Combina los ingredientes conectados en el Taller del manitas." } = {},
) => ({
  type: "recipe",
  id,
  name,
  image: sprite(file),
  ingredients,
  progressId,
  info,
});
const material = (id, name, file, info, progressId = id) => ({
  type: "item",
  ...item(id, name, file),
  info,
  progressId,
});

export const craftProjects = [
  recipe("ankh-shield", "Escudo de Ankh", "ankh-shield", [
    recipe("obsidian-shield", "Escudo de obsidiana", "obsidian-shield", [
      material("cobalt-shield", "Escudo de cobalto", "cobalt-shield", "Busca en cofres dorados del Dungeon; necesitas una llave dorada para abrirlos."),
      recipe("obsidian-skull", "Cráneo de obsidiana", "obsidian-skull", [
        material("obsidian-stack", "Obsidiana ×20", "obsidian", "Haz que el agua toque la lava y mina la obsidiana con un pico de pesadilla, de muerte o mejor."),
      ], { info: "Fabrica 20 de obsidiana en un horno." }),
    ]),
    recipe("ankh-charm", "Amuleto de Ankh", "ankh-charm", [
      material("blindfold", "Venda", "blindfold", "La sueltan los Slimes corruptos o carmesíes y las Momias oscuras o de sangre."),
      recipe("armor-bracing", "Refuerzo de armadura", "armor-bracing", [
        material("armor-polish", "Pulidor de armadura", "armor-polish", "Lo sueltan los Huesos acorazados azules del Dungeon o los Esqueletos acorazados de las cavernas, en modo difícil."),
        material("vitamins", "Vitaminas", "vitamins", "Las sueltan los Corruptores de la Corrupción y los Floaty Gross del Carmesí, en modo difícil."),
      ]),
      recipe("medicated-bandage", "Vendaje medicado", "medicated-bandage", [
        material("adhesive-bandage", "Vendaje adhesivo", "adhesive-bandage", "Lo sueltan los Huesos acorazados oxidados del Dungeon, los Licántropos y los Peces pescador."),
        material("bezoar", "Bezoar", "bezoar", "Lo sueltan Avispones y Avispones musgosos de la Jungla, y los Lodos tóxicos."),
      ]),
      recipe("the-plan", "El plan", "the-plan", [
        material("fast-clock", "Reloj rápido", "fast-clock", "Lo sueltan las Hadas del bioma sagrado, los Espectros y las Momias."),
        material("trifold-map", "Mapa triple", "trifold-map", "Lo sueltan los Murciélagos gigantes, las Momias claras y los Payasos."),
      ]),
      recipe("countercurse-mantra", "Mantra de contramaldición", "countercurse-mantra", [
        material("nazar", "Nazar", "nazar", "Lo sueltan los cráneos malditos del Dungeon y enemigos como el Martillo maldito, el Hacha carmesí y la Espada encantada viviente."),
        material("megaphone", "Megáfono", "megaphone", "Lo sueltan las Hadas del bioma sagrado, las Momias y las Medusas verdes."),
      ]),
    ]),
  ]),
  recipe("zenith", "Zenith", "zenith", [
    material("copper-shortsword", "Espada corta de cobre", "copper-shortsword", "La recibes al crear un personaje normal. Si la perdiste, fabrícala con 5 lingotes de cobre en un yunque."),
    material("starfury", "Furia estelar", "starfury", "Busca en cofres de las islas flotantes; también puede salir de cajas del cielo pescadas."),
    material("meowmere", "Miaumere", "meowmere", "La suelta el Señor de la Luna."),
    material("influx-waver", "Onda Influx", "influx-waver", "La suelta la Nave marciana durante la invasión marciana. Deja escapar una Sonda marciana para iniciar el evento."),
    material("terra-blade", "Hoja de Terra", "terra-blade", "Combina Excalibur verdadera y Filo nocturno verdadero en un yunque de mithril u oricalco."),
    material("seedler", "Semilladora", "seedler", "La suelta Plantera. Invócala rompiendo un bulbo de Plantera en la Jungla subterránea, tras derrotar a los jefes mecánicos."),
    material("enchanted-sword", "Espada encantada", "enchanted-sword", "Busca un Santuario de espada encantada (un túnel estrecho que termina en una cueva arcoíris) o pesca cajas doradas/de titanio."),
    material("horsemans-blade", "Espada del jinete", "the-horsemans-blade", "La suelta el Jinete calabaza durante la Luna de calabaza; inicia el evento con un Medallón de luna de calabaza."),
    material("star-wrath", "Ira estelar", "star-wrath", "La suelta el Señor de la Luna."),
    material("bee-keeper", "Cuidador de abejas", "bee-keeper", "La suelta la Abeja reina. Rompe una larva en una colmena de la Jungla subterránea o usa una Abeeminación en la Jungla."),
  ], { info: "Combina las 10 espadas en un yunque de mithril u oricalco." }),
  recipe("terraspark", "Botas Terraspark", "terraspark-boots", [
    recipe("frostspark-boots", "Botas de escarcha", "frostspark-boots", [
      recipe("lightning-boots", "Botas relámpago", "lightning-boots", [
        recipe("spectre-boots", "Botas espectro", "spectre-boots", [
          material("rocket-boots", "Botas cohete", "rocket-boots", "Rescata al Duende manitas tras vencer al Ejército goblin y cómpraselas.", "rocket-boots-rocket-boots"),
          {
            type: "choice",
            id: "running-boots",
            name: "Botas para correr · elige una",
            options: [
              material("hermes-boots", "Botas de Hermes", "hermes-boots", "Busca en cofres dorados de cuevas subterráneas."),
              material("flurry-boots", "Botas de ráfaga", "flurry-boots", "Busca en cofres congelados del bioma de nieve o pesca cajas congeladas."),
              material("sailfish-boots", "Botas de pez vela", "sailfish-boots", "Pesca cajas de madera o de hierro y ábrelas."),
              material("dunerider-boots", "Botas de las dunas", "dunerider-boots", "Busca en cofres del desierto subterráneo o pesca cajas de oasis/espejismo."),
            ],
          },
        ]),
        material("aglet", "Aglet", "aglet", "Busca en cofres de la superficie; también sale de cajas de madera o lo vende el Mercader esqueleto en luna nueva."),
        material("anklet-of-wind", "Tobillera del viento", "anklet-of-the-wind", "Busca en cofres de hiedra de santuarios de la Jungla subterránea o pesca cajas de jungla."),
      ]),
      material("ice-skates", "Patines de hielo", "ice-skates", "Busca en cofres congelados del bioma de nieve o pesca cajas congeladas/boreales."),
    ], { progressId: "frostspark-final" }),
    recipe("lava-waders", "Zancudas de lava", "lava-waders", [
      recipe("obsidian-water-boots", "Botas de agua de obsidiana", "obsidian-water-walking-boots", [
        material("water-walking-boots", "Botas para caminar sobre agua", "water-walking-boots", "Busca en cofres de agua sumergidos o pesca cajas oceánicas/costeras."),
        recipe("obsidian-skull", "Cráneo de obsidiana", "obsidian-skull", [
          material("obsidian-stack", "Obsidiana ×20", "obsidian", "Haz que el agua toque la lava y mina la obsidiana con un pico de pesadilla, de muerte o mejor."),
        ], { info: "Fabrica 20 de obsidiana en un horno." }),
      ]),
      material("lava-charm", "Amuleto de lava", "lava-charm", "Busca en cofres de la capa de lava o pesca cajas de obsidiana/infierno. También puedes transmutar una Piedra magma en el Shimmer."),
      material("obsidian-rose", "Rosa de obsidiana", "obsidian-rose", "La sueltan los Diablillos de fuego en el Inframundo."),
    ], { progressId: "lava-waders-final" }),
  ]),
];

export const bossGroups = [
  {
    name: "Antes del modo difícil",
    bosses: [
      { id: "king-slime", name: "Rey Slime", image: bossSprite("king-slime"), optional: true },
      { id: "eye-of-cthulhu", name: "Ojo de Cthulhu", image: bossSprite("eye-of-cthulhu") },
      { id: "evil-boss", name: "Devoramundos / Cerebro de Cthulhu", images: [bossSprite("eater-of-worlds"), bossSprite("brain-of-cthulhu")] },
      { id: "queen-bee", name: "Abeja reina", image: bossSprite("queen-bee") },
      { id: "skeletron", name: "Esqueletrón", image: bossSprite("skeletron") },
      { id: "deerclops", name: "Ciervíclope", image: bossSprite("deerclops"), optional: true },
      { id: "wall-of-flesh", name: "Muro carnoso", image: bossSprite("wall-of-flesh") },
    ],
  },
  {
    name: "Modo difícil",
    bosses: [
      { id: "queen-slime", name: "Reina Slime", image: bossSprite("queen-slime"), optional: true },
      { id: "destroyer", name: "Destructor", image: bossSprite("destroyer") },
      { id: "twins", name: "Los Gemelos", image: bossSprite("twins") },
      { id: "skeletron-prime", name: "Esqueletrón Prime", image: bossSprite("skeletron-prime") },
      { id: "plantera", name: "Plantera", image: bossSprite("plantera") },
      { id: "golem", name: "Gólem", image: bossSprite("golem") },
      { id: "duke-fishron", name: "Duque Fishron", image: bossSprite("duke-fishron"), optional: true },
      { id: "empress-of-light", name: "Emperatriz de la Luz", image: bossSprite("empress-of-light"), optional: true },
      { id: "lunatic-cultist", name: "Cultista lunático", image: bossSprite("lunatic-cultist") },
      { id: "celestial-pillars", name: "Pilares celestiales", images: ["solar-pillar", "vortex-pillar", "nebula-pillar", "stardust-pillar"].map(bossSprite) },
      { id: "moon-lord", name: "Señor de la Luna", image: bossSprite("moon-lord") },
    ],
  },
];