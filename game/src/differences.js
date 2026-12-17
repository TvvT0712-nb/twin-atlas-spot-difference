// The six plates of The Twin Atlas and the ten differences hidden in each.
// Coordinates are fractions of the plate (x right, y down); r is the click
// radius as a fraction of plate width. The painters in scenes-*.js read the
// same ids: the right-hand plate is painted with every id "altered", the
// left-hand plate with none, so a difference is exactly one painter branch.
export const SCENES = [
  { id: 'harbour', plate: 'Plate I', title: 'Gullharbour at Dawn', seconds: 180, difficulty: 1, painter: 'drawHarbourPlate' },
  { id: 'market', plate: 'Plate II', title: 'The Lantern Market', seconds: 175, difficulty: 2, painter: 'drawMarketPlate' },
  { id: 'glasshouse', plate: 'Plate III', title: 'The Glasshouse', seconds: 170, difficulty: 3, painter: 'drawGlasshousePlate' },
  { id: 'station', plate: 'Plate IV', title: 'Night Train to Brineford', seconds: 165, difficulty: 4, painter: 'drawStationPlate' },
  { id: 'bakery', plate: 'Plate V', title: 'The Midnight Bakery', seconds: 160, difficulty: 5, painter: 'drawBakeryPlate' },
  { id: 'observatory', plate: 'Plate VI', title: 'The Twin Observatory', seconds: 155, difficulty: 6, painter: 'drawObservatoryPlate' },
];

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const DIFFERENCES = {
  harbour: [
    d('lamp', 0.845, 0.205, 0.045, 'the lighthouse lamp burns a different colour'),
    d('flag', 0.845, 0.105, 0.04, 'the lighthouse flag flies the other way'),
    d('birds', 0.30, 0.13, 0.055, 'one gull is missing from the flock'),
    d('sail', 0.205, 0.635, 0.05, 'the red boat lost its sail stripe'),
    d('window', 0.115, 0.475, 0.04, 'a cottage window went dark'),
    d('crates', 0.565, 0.795, 0.05, 'a crate vanished from the stack'),
    d('buoy', 0.435, 0.875, 0.045, 'the buoy changed its stripes'),
    d('clock', 0.63, 0.365, 0.045, 'the harbour clock tells a different time'),
    d('cat', 0.705, 0.815, 0.045, 'the pier cat is gone'),
    d('sign', 0.36, 0.545, 0.055, 'the harbour sign lost a letter'),
  ],
  market: [
    d('lantern', 0.18, 0.16, 0.045, 'one lantern in the string changed colour'),
    d('awning', 0.30, 0.36, 0.055, 'the fruit stall awning lost a stripe'),
    d('oranges', 0.245, 0.565, 0.05, 'an orange is missing from the pile'),
    d('banner', 0.62, 0.14, 0.055, 'the market banner lost a letter'),
    d('jars', 0.795, 0.52, 0.045, 'a spice jar changed colour'),
    d('scale', 0.47, 0.55, 0.045, 'the weighing scale needle moved'),
    d('umbrella', 0.885, 0.33, 0.05, 'the parasol changed its pattern'),
    d('cat', 0.68, 0.83, 0.045, 'the market cat lost its tail tip'),
    d('tag', 0.36, 0.68, 0.04, 'a price tag shows a different number'),
    d('bird', 0.545, 0.27, 0.04, 'the sparrow on the signpost flew away'),
  ],
  glasshouse: [
    d('tulip', 0.125, 0.735, 0.045, 'one tulip in the row changed colour'),
    d('can', 0.83, 0.78, 0.05, 'the watering can is missing'),
    d('butterfly', 0.38, 0.24, 0.045, 'a butterfly is missing'),
    d('pot', 0.60, 0.72, 0.045, 'a flowerpot lost its stripe'),
    d('thermo', 0.905, 0.38, 0.04, 'the thermometer reads warmer'),
    d('bee', 0.52, 0.42, 0.04, 'the bee moved to another flower'),
    d('packet', 0.27, 0.83, 0.045, 'a seed packet lost a letter'),
    d('frog', 0.70, 0.88, 0.045, 'the frog by the pond is gone'),
    d('pane', 0.47, 0.15, 0.05, 'a roof pane changed tint'),
    d('mushroom', 0.09, 0.85, 0.04, 'a toadstool cap lost its spots'),
  ],
  station: [
    d('clock', 0.50, 0.20, 0.05, 'the station clock tells a different time'),
    d('window', 0.30, 0.52, 0.045, 'a carriage window went dark'),
    d('suitcase', 0.66, 0.80, 0.05, 'a suitcase changed colour'),
    d('sign', 0.50, 0.345, 0.06, 'the station sign lost a letter'),
    d('pigeons', 0.16, 0.86, 0.055, 'one pigeon is missing'),
    d('lamp', 0.885, 0.42, 0.045, 'a platform lamp went out'),
    d('poster', 0.115, 0.45, 0.05, 'the poster lost its star'),
    d('scarf', 0.78, 0.68, 0.045, 'the scarf on the bench changed stripes'),
    d('signal', 0.925, 0.20, 0.04, 'the signal light changed colour'),
    d('wheel', 0.435, 0.72, 0.045, 'a carriage wheel lost a spoke'),
  ],
  bakery: [
    d('cherries', 0.20, 0.48, 0.045, 'the cake lost a cherry'),
    d('croissant', 0.42, 0.66, 0.05, 'a croissant is missing from the tray'),
    d('jar', 0.83, 0.36, 0.045, 'a flour jar label changed'),
    d('oven', 0.68, 0.58, 0.055, 'the oven glow changed colour'),
    d('sign', 0.50, 0.145, 0.06, 'the bakery sign lost a letter'),
    d('cup', 0.13, 0.74, 0.04, 'a cup on the counter changed colour'),
    d('clock', 0.905, 0.16, 0.045, 'the bakery clock tells a different time'),
    d('bunting', 0.30, 0.26, 0.05, 'one bunting flag changed colour'),
    d('loaf', 0.58, 0.82, 0.05, 'a loaf lost its score marks'),
    d('mouse', 0.90, 0.86, 0.04, 'the bakery mouse is gone'),
  ],
  observatory: [
    d('star', 0.24, 0.18, 0.045, 'a star is missing from the constellation'),
    d('telescope', 0.56, 0.46, 0.055, 'the telescope band changed colour'),
    d('crater', 0.845, 0.16, 0.05, 'the moon lost a crater'),
    d('comet', 0.66, 0.13, 0.055, 'the comet tail grew shorter'),
    d('slit', 0.38, 0.38, 0.05, 'the dome slit is wider'),
    d('planet', 0.12, 0.34, 0.045, 'the ringed planet lost its ring tilt'),
    d('chart', 0.80, 0.66, 0.05, 'the star chart lost a letter'),
    d('lamp', 0.17, 0.72, 0.04, 'the desk lamp changed colour'),
    d('owl', 0.92, 0.52, 0.04, 'the owl closed one eye'),
    d('dish', 0.68, 0.80, 0.05, 'the small dish turned the other way'),
  ],
};
