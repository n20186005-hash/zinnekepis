// Pedestrian approaches with verified detours around timed passages.
// Coordinates are latitude, longitude. Each engine snaps to a different path.
const zinneke = '50.8487904,4.3456899';
const bourse = '50.848176,4.350743';
const royale = '50.8422533,4.3594191';
const halle = '50.8328825,4.3448578';
const manneken = '50.8449861,4.3499932';
const brouckere = '50.850990,4.352109';

type Engine = 'fossgis_osrm_foot' | 'fossgis_valhalla_foot' | 'graphhopper_foot';
function leg(from: string, to: string, engine: Engine = 'fossgis_osrm_foot') {
  return `https://www.openstreetmap.org/directions?engine=${engine}&route=${encodeURIComponent(from + ';' + to)}`;
}

// Profile 2 selects walking in the FOSSGIS route planner.
function viaWalk(...stops: string[]) {
  const locations = stops.map(stop => `loc=${stop}`).join('&');
  return `https://routing.openstreetmap.de/?hl=en&profile=2&${locations}`;
}

// Keep the route on the public footways approaching Place Royale.
const royaleFootway = [
  '50.848798,4.345684',
  '50.846858,4.347095',
  '50.845572,4.350807',
  '50.844516,4.354184',
  '50.844147,4.357620',
  '50.842322,4.359272',
] as const;

function graphHopperWalk(...stops: string[]) {
  const points = stops.map(stop => `point=${encodeURIComponent(stop)}`).join('&');
  return `https://graphhopper.com/maps/?${points}&profile=foot`;
}

type Walk = { links: [string] } | { links: [string, string]; via: string; oneClick?: string; gpx?: string };
export const walkingRoutes: Partial<Record<string, Walk>> = {
  'grandPlaceRoute': { oneClick: viaWalk('50.8466827,4.3525588', bourse, zinneke), via: 'Rue de la Bourse', links: [leg('50.8466827,4.3525588', bourse), leg(bourse, zinneke)] },
  'centralStationRoute': { oneClick: viaWalk('50.8455802,4.3567358', manneken, zinneke), via: 'Manneken Pis', links: [leg('50.8455802,4.3567358', manneken), leg(manneken, zinneke)] },
  // End just before the fountain so Valhalla does not snap to the gate behind it.
  'jeannekeRoute': { links: [leg(zinneke, '50.84850,4.35409', 'fossgis_valhalla_foot')] },
  'topicRoute': { links: [leg(zinneke, manneken)] },
  'publicTransport': { links: [leg('50.8512209,4.3529692', zinneke)] },
  'train-world': { links: [leg(zinneke, '50.8777486,4.3791054')] },
  'place-des-martyrs': { links: [leg(zinneke, '50.8517697,4.3562042')] },
  'museum-of-natural-sciences': {
    gpx: '/api/walks/natural-sciences.gpx',
    via: 'Place Royale',
    links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8364796,4.3761946')],
  },
  'grand-place': { oneClick: viaWalk(zinneke, bourse, '50.8466827,4.3525588'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8466827,4.3525588')] },
  'grand-hospice': { links: [leg(zinneke, '50.8534404,4.3500962')] },
  'van-buuren-museum-and-gardens': { oneClick: viaWalk(zinneke, halle, '50.810078,4.3539145'), via: 'Porte de Hal', links: [leg(zinneke, halle), leg(halle, '50.810078,4.3539145')] },
  'house-of-european-history': {
    oneClick: graphHopperWalk(
      ...royaleFootway,
      '50.840180,4.379270', // Park gate opposite Place Jean Rey.
      '50.8400843,4.3791699',
      '50.8400312,4.3791208',
      '50.8398661,4.3788565',
      '50.8398172,4.3788143', // Foot of the Eastman building's front steps.
    ),
    via: 'Place Royale',
    links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.83981,4.37881', 'fossgis_valhalla_foot')],
  },
  'la-fonderie': { links: [leg(zinneke, '50.852407,4.3358083')] },
  'fashion-and-lace-museum': { links: [leg(zinneke, '50.8457586,4.3519518')] },
  'brel-foundation': { links: [leg(zinneke, '50.8442468,4.3519997')] },
  'national-bank-museum': { links: [leg(zinneke, '50.8498219,4.3571298')] },
  'centrale-contemporary-art': { links: [leg(zinneke, '50.8503459,4.3480252')] },
  'bozar': { links: [leg(zinneke, '50.8442884,4.3594749', 'fossgis_valhalla_foot')] },
  'brussels-city-museum': { oneClick: viaWalk(zinneke, bourse, '50.8469252,4.3527116'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8469252,4.3527116')] },
  'comic-art-museum': { links: [leg(zinneke, '50.8510096,4.3600362')] },
  'chapel-church': { links: [leg(zinneke, '50.84163,4.35072')] },
  'marche-aux-poissons': { links: [leg(zinneke, '50.85193,4.347756')] },
  'autoworld-brussels': { oneClick: viaWalk(zinneke, bourse, '50.8399228,4.3937344'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8399228,4.3937344')] },
  'choco-story-brussels': { links: [leg(zinneke, '50.8453051,4.3501321')] },
  'halle-gate': { links: [leg(zinneke, halle)] },
  'brussels-tram-museum': {
    oneClick: graphHopperWalk(
      ...royaleFootway,
      '50.8312765,4.4332247', // Turn off the sidewalk at the visitor approach.
      '50.83128,4.4333371',
      '50.8312207,4.4333954',
      '50.8313471,4.4334295',
    ),
    via: 'Place Royale',
    links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8313471,4.4334295')],
  },
  'notre-dame-de-bon-secours': { links: [leg(zinneke, '50.8455279,4.3474891')] },
  'royal-palace-brussels': { links: [leg(zinneke, '50.84248,4.36265', 'fossgis_valhalla_foot')] },
  'kanal-centre-pompidou': { links: [leg(zinneke, '50.8585822,4.3479352', 'graphhopper_foot')] },
  'bruxella-1238': { links: [leg(zinneke, '50.8481636,4.3499162')] },
  'cantillon-brewery-gueuze-museum': { links: [leg(zinneke, '50.8415748,4.3356154')] },
  'brussels-bourse': { links: [leg(zinneke, '50.8480404,4.3493348')] },
  'royal-toone-theatre': { oneClick: viaWalk(zinneke, bourse, '50.8472608,4.3533973'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8472608,4.3533973')] },
  'grand-sablon-antiques-market': { links: [leg(zinneke, '50.84068,4.35492')] },
  'art-et-marges-museum': { links: [leg(zinneke, '50.8347281,4.3463823')] },
  'bois-de-la-cambre': { oneClick: viaWalk(zinneke, halle, '50.8146016,4.3728875'), via: 'Porte de Hal', links: [leg(zinneke, halle), leg(halle, '50.8146016,4.3728875')] },
  'notre-dame-du-sablon': { links: [leg(zinneke, '50.84056,4.35586')] },
  'josaphat-park': { links: [leg(zinneke, '50.862704,4.382107')] },
  'royal-galleries-saint-hubert': { oneClick: viaWalk(zinneke, bourse, '50.846874,4.354294'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.846874,4.354294')] },
  'black-tower': { links: [leg(zinneke, '50.8508159,4.3498073')] },
  'la-monnaie': { oneClick: viaWalk(zinneke, brouckere, '50.8497614,4.353875'), via: 'Place De Brouckère', links: [leg(zinneke, brouckere), leg(brouckere, '50.8497614,4.353875')] },
  'beguinage-church': { links: [leg(zinneke, '50.8525681,4.3501433', 'fossgis_valhalla_foot')] },
  'petit-sablon-garden': { links: [leg(zinneke, '50.839325,4.3562754')] },
  'botanique-cultural-centre': { links: [leg(zinneke, '50.8545859,4.3662855')] },
  'brussels-planetarium': { links: [leg(zinneke, '50.8931545,4.3373402')] },
  'saint-james-coudenberg-church': { links: [leg(zinneke, '50.8420263,4.359945', 'fossgis_valhalla_foot')] },
  'notre-dame-aux-riches-claires': { links: [leg(zinneke, '50.8471122,4.3462502')] },
  'sainte-catherine-church': { links: [leg(zinneke, '50.8507039,4.348117')] },
  'evere-mill-and-food-museum': { links: [leg(zinneke, '50.8730644,4.3952618')] },
  'art-and-history-museum': { oneClick: graphHopperWalk(...royaleFootway, '50.839370,4.391580'), via: 'Place Royale', links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8393673,4.3915826')] },
  'atomium': { links: [leg(zinneke, '50.8950214,4.3414208')] },
  'horta-museum': { oneClick: viaWalk(zinneke, halle, '50.8242043,4.3555594'), via: 'Porte de Hal', links: [leg(zinneke, halle), leg(halle, '50.8242043,4.3555594')] },
  'saint-nicholas-church': { oneClick: viaWalk(zinneke, bourse, '50.8477724,4.3516566'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8477724,4.3516566')] },
  'leopold-park': { oneClick: graphHopperWalk(...royaleFootway, '50.840180,4.379270'), via: 'Place Royale', links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8401842,4.3792659')] },
  'cauchie-house': { oneClick: graphHopperWalk(...royaleFootway, '50.838430,4.395350'), via: 'Place Royale', links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8384342,4.3953451')] },
  'magritte-museum': { links: [leg(zinneke, '50.842292,4.3587528', 'fossgis_valhalla_foot')] },
  'mont-des-arts': { links: [leg(zinneke, '50.8436836,4.3569956', 'fossgis_valhalla_foot')] },
  'design-museum-brussels': { links: [leg(zinneke, '50.8976825,4.3412018', 'fossgis_valhalla_foot')] },
  'garderobe-mannekenpis': { links: [leg(zinneke, '50.8441511,4.3510546')] },
  'musical-instruments-museum': { links: [leg(zinneke, '50.8428279,4.3587843', 'fossgis_valhalla_foot')] },
  'kbr-museum': { links: [leg(zinneke, '50.8433024,4.3570265', 'fossgis_valhalla_foot')] },
  'villa-empain': { oneClick: viaWalk(zinneke, halle, '50.8075312,4.3844618'), via: 'Porte de Hal', links: [leg(zinneke, halle), leg(halle, '50.8075312,4.3844618')] },
  'egmont-park': { links: [leg(zinneke, '50.8380975,4.3555517')] },
  'brussels-park': { oneClick: graphHopperWalk(...royaleFootway, '50.842840,4.362730'), via: 'Place Royale', links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8428366,4.3627305')] },
  'autrique-house': { links: [leg(zinneke, '50.8632479,4.3731589')] },
  'congress-column': { oneClick: viaWalk(zinneke, bourse, '50.850112,4.3634532'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.850112,4.3634532')] },
  'koekelberg-basilica': { links: [leg(zinneke, '50.866906,4.316516')] },
  'belvue-museum': { links: [leg(zinneke, '50.842666,4.3607618', 'fossgis_valhalla_foot')] },
  'erasmus-house': { links: [leg(zinneke, '50.8365527,4.3081216', 'graphhopper_foot')] },
  'hotel-van-eetvelde': { links: [leg(zinneke, '50.8471371,4.3803668', 'fossgis_valhalla_foot')] },
  'brussels-city-hall': { oneClick: viaWalk(zinneke, bourse, '50.8466455,4.3520132'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8466455,4.3520132')] },
  'saint-michael-gudula-cathedral': { oneClick: viaWalk(zinneke, bourse, '50.8477546,4.3592839'), via: 'Rue de la Bourse', links: [leg(zinneke, bourse), leg(bourse, '50.8477546,4.3592839')] },
  'coudenberg-palace': { links: [leg(zinneke, '50.842666,4.3607618', 'fossgis_valhalla_foot')] },
  'jeu-de-balle-flea-market': { links: [leg(zinneke, '50.8369507,4.345834')] },
  'brussels-migration-museum': { links: [leg(zinneke, '50.8576933,4.3436025')] },
  'place-royale': { links: [leg(zinneke, royale, 'fossgis_valhalla_foot')] },
  'mini-europe': { links: [leg(zinneke, '50.8947678,4.3390199')] },
  'sewer-museum': { links: [leg(zinneke, '50.8446324,4.3389506')] },
  'halles-saint-gery': { links: [leg(zinneke, '50.8481152,4.3474467')] },
  'wiels': { links: [leg(zinneke, '50.8243791,4.3259616')] },
  'museum-of-illusions-brussels': { links: [leg(zinneke, '50.850661,4.3535691')] },
  'magritte-ticket-desk': { oneClick: graphHopperWalk(...royaleFootway, '50.841530,4.358160'), via: 'Place Royale', links: [leg(zinneke, royale, 'fossgis_valhalla_foot'), leg(royale, '50.8415295,4.358156')] },
};
