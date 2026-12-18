import { walkingRoutes } from '@/data/walking-routes';
import type { Locale } from '@/i18n/routing';

const labels = {
  en: ['Walk with OpenStreetMap', 'Show the main entrance'],
  fr: ['Itinéraire à pied sur OpenStreetMap', 'Voir l’entrée principale'],
  nl: ['Wandelroute op OpenStreetMap', 'Bekijk de hoofdingang'],
  zh: ['OpenStreetMap 备用步行导航', '查看正门位置'],
};

const instructions = {
  en: ['Walk to', 'Continue from', 'On-site tickets at Rue de la Régence 3'],
  fr: ['Aller jusqu’à', 'Repartir de', 'Billets sur place au 3 rue de la Régence'],
  nl: ['Loop naar', 'Ga verder vanaf', 'Tickets ter plaatse aan Regentschapsstraat 3'],
  zh: ['先走到', '从', '现场购票处（Rue de la Régence 3）'],
};

const routeOptions = {
  en: ['Open the full walk with OpenStreetMap', 'Open as two separate walks'],
  fr: ['Ouvrir le trajet complet sur OpenStreetMap', 'Ouvrir les deux étapes séparément'],
  nl: ['Open de volledige wandelroute op OpenStreetMap', 'Open de twee delen afzonderlijk'],
  zh: ['用 OpenStreetMap 一键打开完整步行路线', '分两段打开步行路线'],
};

const notes: Partial<Record<string, Record<Locale, string>>> = {
  grandPlaceRoute: {
    en: 'Start on Grand Place. Follow Rue de la Bourse outside the building, then continue to Het Zinneke.',
    fr: 'Depuis la Grand-Place, longez la Bourse par la rue de la Bourse, puis continuez vers Het Zinneke.',
    nl: 'Vertrek op de Grote Markt. Loop buiten langs de Beurs via de Beursstraat en wandel verder naar Het Zinneke.',
    zh: '从大广场出发，沿交易所外侧的 Rue de la Bourse 走，再继续前往撒尿小狗雕像。',
  },
  centralStationRoute: {
    en: 'This alternative leaves Brussels-Central via Carrefour de l’Europe and stops at Manneken Pis on the way to Het Zinneke.',
    fr: 'Depuis la gare Centrale, sortez carrefour de l’Europe. Cet itinéraire passe par Manneken Pis avant de rejoindre Het Zinneke.',
    nl: 'Neem in Brussel-Centraal de uitgang Europakruispunt. Deze route gaat via Manneken Pis naar Het Zinneke.',
    zh: '从布鲁塞尔中央车站的 Carrefour de l’Europe 出口出发，这条备用路线经撒尿小童前往撒尿小狗雕像。',
  },
  'design-museum-brussels': {
    en: 'Follow the pedestrian signs to Place de Belgique 20, opposite Hall 5. The route uses a lift near the entrance.',
    fr: 'Suivez les panneaux piétons vers la place de Belgique 20, face au Palais 5. Le trajet emprunte un ascenseur près de l’entrée.',
    nl: 'Volg de voetgangersborden naar Belgiëplein 20, tegenover Paleis 5. De route gebruikt een lift bij de ingang.',
    zh: '按步行标志前往 5 号展馆对面的 Place de Belgique 20 号。路线在入口附近使用电梯。',
  },
  jeannekeRoute: {
    en: 'From Rue des Bouchers, turn into Impasse de la Fidélité. The fountain is on the right before the gate at the end of the alley.',
    fr: 'Depuis la rue des Bouchers, prenez l’impasse de la Fidélité. La fontaine est à droite avant la grille au fond de l’impasse.',
    nl: 'Sla vanuit de Beenhouwersstraat de Getrouwheidsgang in. De fontein staat rechts vóór het hek aan het einde van de steeg.',
    zh: '从 Rue des Bouchers 转入 Impasse de la Fidélité。喷泉在右手边，走到巷尾铁门前就能看到。',
  },
  'museum-of-natural-sciences': {
    en: 'Coming from Rue Wiertz, turn left at 29 Rue Vautier. Take the paved footpath before the parking barrier. The route ends here. Follow the pedestrian signs for the last 20 metres to the main entrance by the dinosaur.',
    fr: 'En venant de la rue Wiertz, tournez à gauche au 29 rue Vautier. Prenez le chemin pavé avant la barrière du parking. Le guidage s’arrête là. Suivez les panneaux piétons sur les 20 derniers mètres jusqu’à l’entrée principale près du dinosaure.',
    nl: 'Kom je uit de Wiertzstraat, sla dan linksaf bij Vautierstraat 29. Neem het verharde voetpad vóór de slagboom. Hier stopt de route. Volg de laatste 20 meter de voetgangersborden naar de hoofdingang bij het dinosaurusbeeld.',
    zh: '从 Rue Wiertz 方向沿 Rue Vautier 走到 29 号，左转后在停车道闸前走铺装人行道。导航在此结束，最后约 20 米按行人标志走到恐龙雕像旁的正门。',
  },
  'autoworld-brussels': {
    en: 'Cross the pedestrian esplanade to the Autoworld entrance at number 11. Stay clear of the vehicle barriers.',
    fr: 'Traversez l’esplanade piétonne jusqu’à l’entrée d’Autoworld au nº 11. Restez à l’écart des barrières réservées aux véhicules.',
    nl: 'Steek het autovrije plein over naar de ingang van Autoworld op nummer 11. Blijf uit de buurt van de slagbomen voor voertuigen.',
    zh: '穿过步行广场，走到 11 号 Autoworld 游客入口，避开车辆道闸。',
  },
  'house-of-european-history': {
    en: 'Inside Leopold Park, follow the House of European History signs to the visitor entrance at Rue Belliard 135.',
    fr: 'Dans le parc Léopold, suivez les panneaux de la Maison de l’histoire européenne jusqu’à l’entrée du public, rue Belliard 135.',
    nl: 'Volg in het Leopoldpark de borden naar de bezoekersingang van het Huis van de Europese geschiedenis, Belliardstraat 135.',
    zh: '进入利奥波德公园后，按欧洲历史之家标志走到 Rue Belliard 135 号游客入口。',
  },
  'mini-europe': {
    en: 'During opening hours, follow the pedestrian signs through Bruparck to the Mini-Europe gate. Avoid the car parks.',
    fr: 'Aux heures d’ouverture, suivez le chemin piéton fléché dans Bruparck jusqu’à l’entrée de Mini-Europe, sans traverser les parkings.',
    nl: 'Volg tijdens de openingsuren de voetgangersborden door Bruparck naar de ingang van Mini-Europe. Vermijd de parkeerterreinen.',
    zh: '开放时段内，沿 Bruparck 的行人标志走到迷你欧洲入口，不要穿过停车场。',
  },
  'koekelberg-basilica': {
    en: 'This walk leads to door 6. For the panorama, follow the signs inside the basilica.',
    fr: 'Cet itinéraire mène à la porte 6. Pour le panorama, suivez les indications à l’intérieur de la basilique.',
    nl: 'Deze route leidt naar deur 6. Volg in de basiliek de borden naar het panorama.',
    zh: '路线通往教堂 6 号门。前往观景台，请按教堂内的标志走。',
  },
  'publicTransport': {
    en: 'Start at exit 3 of De Brouckère station.',
    fr: 'Partez de la sortie 3 de la station De Brouckère.',
    nl: 'Vertrek bij uitgang 3 van station De Brouckère.',
    zh: '从 De Brouckère 站 3 号出口出发。',
  },
};

export default function WalkingBackup({ destination, locale }: { destination: string; locale: Locale }) {
  const walk = walkingRoutes[destination];
  if (!walk) return null;
  const [first, second, tickets] = instructions[locale];
  const note = notes[destination]?.[locale];
  const link = 'inline-block py-1 font-medium underline underline-offset-4';
  const steps = 'via' in walk && (
    <ol className="list-decimal pl-5">
      <li><a className={link} href={walk.links[0]}>{first} {walk.via}</a></li>
      <li><a className={link} href={walk.links[1]}>{second} {walk.via}{locale === 'zh' && ' 继续走'}</a></li>
    </ol>
  );
  return (
    <div className="space-y-2 border-l-2 pl-4 text-sm leading-relaxed">
      {destination === 'magritte-ticket-desk' && <p className="font-semibold">{tickets}</p>}
      {'via' in walk ? (
        walk.oneClick ? (
          <>
            <a className={link} href={walk.oneClick}>{routeOptions[locale][0]}</a>
            <details>
              <summary className="cursor-pointer py-1">{routeOptions[locale][1]}</summary>
              {steps}
            </details>
          </>
        ) : (
          <>
            <p className="font-medium">{labels[locale][0]}</p>
            {steps}
          </>
        )
      ) : (
        <a className={link} href={walk.links[0]}>{labels[locale][0]}</a>
      )}
      {note && <p>{note}</p>}
      {destination === 'museum-of-natural-sciences' && (
        <a className={link} href="https://www.openstreetmap.org/node/6258623037">{labels[locale][1]}</a>
      )}
    </div>
  );
}
