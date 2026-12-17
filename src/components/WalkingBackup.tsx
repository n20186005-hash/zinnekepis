import type { Locale } from '@/i18n/routing';

const labels = {
  en: ['Walk with OpenStreetMap', 'Show the main entrance'],
  fr: ['Itinéraire à pied sur OpenStreetMap', 'Voir l’entrée principale'],
  nl: ['Wandelroute op OpenStreetMap', 'Bekijk de hoofdingang'],
  zh: ['OpenStreetMap 备用步行导航', '查看正门位置'],
};

const walks = {
  jeannekeRoute: {
    end: '50.8485237,4.3541145',
    en: 'From Rue des Bouchers, turn into Impasse de la Fidélité. The fountain is on the right before the gate at the end of the alley.',
    fr: 'Depuis la rue des Bouchers, prenez l’impasse de la Fidélité. La fontaine est à droite avant la grille au fond de l’impasse.',
    nl: 'Sla vanuit de Beenhouwersstraat de Getrouwheidsgang in. De fontein staat rechts vóór het hek aan het einde van de steeg.',
    zh: '从 Rue des Bouchers 转入 Impasse de la Fidélité。喷泉在右手边，走到巷尾铁门前就能看到。',
  },
  'museum-of-natural-sciences': {
    // The entrance node is disconnected. Routing straight to it snaps to the parking aisle.
    end: '50.8364796,4.3761946',
    en: 'Coming from Rue Wiertz, turn left at 29 Rue Vautier. Take the paved footpath before the parking barrier. The route ends here. Follow the pedestrian signs for the last 20 metres to the main entrance by the dinosaur.',
    fr: 'En venant de la rue Wiertz, tournez à gauche au 29 rue Vautier. Prenez le chemin pavé avant la barrière du parking. Le guidage s’arrête là. Suivez les panneaux piétons sur les 20 derniers mètres jusqu’à l’entrée principale près du dinosaure.',
    nl: 'Kom je uit de Wiertzstraat, sla dan linksaf bij Vautierstraat 29. Neem het verharde voetpad vóór de slagboom. Hier stopt de route. Volg de laatste 20 meter de voetgangersborden naar de hoofdingang bij het dinosaurusbeeld.',
    zh: '从 Rue Wiertz 方向沿 Rue Vautier 走到 29 号，左转后在停车道闸前走铺装人行道。导航在此结束，最后约 20 米按行人标志走到恐龙雕像旁的正门。',
  },
  'autoworld-brussels': {
    end: '50.8399228,4.3937344',
    en: 'Cross the pedestrian esplanade to the Autoworld entrance at number 11. Stay clear of the vehicle barriers.',
    fr: 'Traversez l’esplanade piétonne jusqu’à l’entrée d’Autoworld au nº 11. Restez à l’écart des barrières réservées aux véhicules.',
    nl: 'Steek het autovrije plein over naar de ingang van Autoworld op nummer 11. Blijf uit de buurt van de slagbomen voor voertuigen.',
    zh: '穿过步行广场，走到 11 号 Autoworld 游客入口，避开车辆道闸。',
  },
};

export default function WalkingBackup({ destination, locale }: { destination: string; locale: Locale }) {
  if (!Object.hasOwn(walks, destination)) return null;
  const walk = walks[destination as keyof typeof walks];
  const route = encodeURIComponent(`50.8487904,4.3456899;${walk.end}`);
  const link = 'font-medium underline underline-offset-4';
  return (
    <div className="space-y-2 border-l-2 pl-4 text-sm leading-relaxed">
      <a className={link} href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=${route}`}>
        {labels[locale][0]}
      </a>
      <p>{walk[locale]}</p>
      {destination === 'museum-of-natural-sciences' && (
        <a className={link} href="https://www.openstreetmap.org/node/6258623037">{labels[locale][1]}</a>
      )}
    </div>
  );
}
