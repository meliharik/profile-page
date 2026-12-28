// Tartu Smart Bike, July 2019: the numbers behind /projects/tartu-smart-bike.
//
// The data is the city's own: Smart Bike statistics for July 2019, published by
// Tartu City Government under CC BY-SA 3.0.
//
// Everything here is counted from the four trip files of the analysis
// (github.com/meliharik/tartu-bike-analysis, data/routes_*.csv) after the
// project's own cleaning: a valid start and end time, a duration between zero
// and 24 hours, a length up to 100 km, no duplicate trip codes. That leaves
// 19,307 of 19,523 trips. The counts agree with the project's EDA report.
// GPS points and the network measures are the report's own figures. The dots
// of the map are a picture, /projects/tartu-gps.webp: one GPS point in a
// hundred (15,255 of them), drawn on the frame below.

export const totals = {
  trips: 19307,
  rawTrips: 19523,
  bikes: 515,
  /** Named stations. The source also has the name "Undetermined", for a bike
      picked up or left away from a dock: 398 starts and 62 ends. */
  stations: 72,
  gpsPoints: 1525424,
  medianMinutes: 13.93,
  medianKm: 2.38,
  /** Share of trips, in percent. */
  under15Minutes: 52.9,
  oneWay: 88.1,
  free: 96.8,
  byApp: 68.6,
  /** Ordered pairs of different named stations with at least one trip. */
  pairsUsed: 3416,
  pairsPossible: 5112,
};

/** The four days, a Thursday and a Friday in two weeks. */
export const days = [
  { date: '2019-07-18', trips: 5228 },
  { date: '2019-07-19', trips: 4137 },
  { date: '2019-07-25', trips: 5092 },
  { date: '2019-07-26', trips: 4850 },
];

/** Trips by the hour they start in, 0 to 23, the four days together. */
export const tripsByHour = [592, 0, 0, 0, 0, 159, 209, 515, 675, 615, 535, 676, 824, 1151, 1179, 1274, 1503, 1639, 1455, 1443, 1396, 1385, 1217, 865];

export const bikeTypes = [
  { name: 'Electric', trips: 15973, bikes: 382, minutes: 23.76, km: 3.24 },
  { name: 'Regular', trips: 3334, bikes: 133, minutes: 14.6, km: 1.92 },
];

/** Trips by length in minutes: twelve steps of five minutes, then everything over an hour. */
export const tripsByMinutes = [2875, 4320, 3017, 1993, 1325, 919, 835, 783, 768, 724, 678, 443, 627];

/** Trips by distance: ten steps of one kilometre, then everything over ten. */
export const tripsByKm = [3946, 4354, 3411, 2661, 1740, 1103, 665, 464, 289, 220, 454];

/** The busiest one-way routes. */
export const topRoutes = [
  { from: "Veeriku", to: "Kannikese", trips: 60 },
  { from: "Uueturu", to: "Soola", trips: 47 },
  { from: "Annelinna keskus", to: "Annelinna kiir", trips: 46 },
  { from: "Aparaaditehas", to: "Uueturu", trips: 43 },
  { from: "Pirogovi plats", to: "Uueturu", trips: 42 },
  { from: "Vabadussild", to: "Uueturu", trips: 40 },
  { from: "Kannikese", to: "Veeriku", trips: 40 },
  { from: "Kaunase puiestee", to: "Eeden", trips: 38 },
];

/** The map's frame: 26.652 to 26.808 east, 58.336 to 58.412 north. */
export const mapFrame = { width: 600, height: 557, /** One kilometre, in frame units. */ km: 65.9 };

export interface Station {
  name: string;
  /** Position on the map, in percent of its width and height. */
  x: number;
  y: number;
  starts: number;
  ends: number;
}

/** A station's radius on the map, in frame units: its area follows its trips. */
export const stationRadius = (station: Station) =>
  2.5 + Math.sqrt((station.starts + station.ends) / 2322) * 9;

/** Every named station, busiest first. */
export const stations: Station[] = (
  [
    ["Uueturu", 47.6, 44.66, 1176, 1146],
    ["Soola", 50.33, 45.52, 807, 832],
    ["Eeden", 63.95, 50.8, 536, 547],
    ["Pirogovi plats", 44.28, 41.93, 517, 539],
    ["Vabadussild", 46.13, 34.27, 479, 491],
    ["Aleksandri", 49.26, 47.13, 418, 433],
    ["Annelinna kiir", 78.78, 51.56, 428, 417],
    ["Veeriku", 28.84, 47.74, 429, 413],
    ["Turusild", 56.89, 44.18, 405, 406],
    ["Annelinna keskus", 74.16, 55.1, 397, 400],
    ["Lõunakeskus", 17.49, 70.74, 385, 400],
    ["Anne saun", 64.09, 44.83, 390, 390],
    ["Aparaaditehas", 40.54, 54.43, 384, 388],
    ["Roosi", 48.57, 37.81, 376, 394],
    ["ERM", 58.63, 23.66, 329, 403],
    ["Tarmeko", 56.37, 62.43, 353, 362],
    ["Magistri", 46.44, 40.99, 343, 370],
    ["Rahu", 44.74, 71.6, 342, 350],
    ["Annelinn", 71.86, 46.67, 347, 340],
    ["Orava", 50.11, 27.17, 332, 334],
    ["Põhja puiestee", 66.39, 37.93, 315, 324],
    ["Raudteejaam", 35.56, 49.46, 310, 325],
    ["Papli", 59.61, 44.23, 308, 313],
    ["Sõbra", 44.37, 61.52, 302, 310],
    ["Kalda tee", 64.28, 50.04, 302, 308],
    ["Karete", 45.51, 81.32, 304, 297],
    ["Riiamäe", 45.07, 49.91, 295, 300],
    ["Vahi", 45.12, 13.72, 287, 303],
    ["Kaunase puiestee", 71.53, 52.94, 284, 301],
    ["Raatuse kool", 54.4, 37.49, 288, 290],
    ["Kuu", 49.76, 59.14, 280, 268],
    ["Pargi", 48.27, 53.92, 276, 272],
    ["Raatuse", 51.49, 38.89, 268, 278],
    ["Kannikese", 20.32, 45.92, 263, 266],
    ["AHHAA", 51.94, 46.0, 255, 264],
    ["Näituse", 36.43, 43.38, 238, 251],
    ["Ülejõe park", 48.18, 40.58, 241, 246],
    ["Ihaste", 81.7, 88.12, 229, 245],
    ["Vanemuise park", 40.6, 50.41, 231, 239],
    ["Rüütli", 44.17, 38.63, 223, 243],
    ["Sõpruse sild", 56.34, 56.29, 237, 228],
    ["Mõisavahe", 81.82, 51.94, 239, 220],
    ["Aura veekeskus", 52.9, 48.35, 210, 181],
    ["Kivilinna", 72.43, 43.12, 194, 197],
    ["Postimaja", 40.04, 87.26, 177, 182],
    ["K. E. von Baeri", 39.95, 39.12, 173, 176],
    ["TÜ raamatukogu", 44.93, 46.32, 168, 171],
    ["Põllu", 38.83, 16.66, 171, 165],
    ["Metallica parkla", 58.16, 24.66, 143, 181],
    ["Raja", 24.74, 65.99, 157, 166],
    ["Torni", 27.93, 32.44, 164, 148],
    ["Sepa turg", 56.86, 82.16, 151, 157],
    ["Viie tee rist", 36.62, 74.88, 147, 158],
    ["Tähtvere spordipark", 34.79, 30.02, 155, 144],
    ["Tamme puiestee", 28.77, 75.98, 148, 150],
    ["Kopli", 39.51, 82.8, 150, 143],
    ["Lossi", 41.33, 42.84, 134, 144],
    ["J. Hurda", 36.16, 37.24, 133, 139],
    ["Kaare", 32.97, 60.11, 134, 137],
    ["Ränilinn", 21.06, 77.0, 135, 130],
    ["Tulbi", 26.93, 53.5, 118, 119],
    ["Annelinna gümnaasium", 75.28, 47.99, 110, 113],
    ["W. Ostwaldi", 27.02, 59.61, 105, 106],
    ["Tamme kool", 35.07, 63.55, 102, 102],
    ["Maarjamõisa", 29.79, 56.74, 97, 106],
    ["Tamme gümnaasium", 24.4, 62.59, 94, 95],
    ["EMÜ spordihoone", 27.27, 29.27, 99, 87],
    ["Tamme staadion", 38.54, 58.49, 87, 99],
    ["Kvissentali", 28.37, 7.15, 84, 80],
    ["Töökoda", 58.75, 84.67, 17, 18],
    ["Delta", 47.92, 37.76, 2, 3],
    ["SPARK Demo", 50.5, 40.93, 2, 2],
  ] as [string, number, number, number, number][]
).map(([name, x, y, starts, ends]) => ({ name, x, y, starts, ends }));
