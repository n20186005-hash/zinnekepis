import { walkingRoutes } from '@/data/walking-routes';
import type { Locale } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';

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

const downloadTrack = {
  en: 'Download GPX for a walking app',
  fr: 'Télécharger le GPX pour une application de randonnée',
  nl: 'GPX downloaden voor een wandelapp',
  zh: '下载 GPX 供步行导航应用使用',
};

const osmandTrackHelp = {
  en: 'In OsmAnd, choose “Follow track” and leave “Attach to the roads” off to keep the footpath to the entrance.',
  fr: 'Dans OsmAnd, choisissez « Suivre la trace » et laissez « Déplacer sur les routes » désactivé pour garder le chemin piéton jusqu’à l’entrée.',
  nl: 'Kies in OsmAnd ‘Volg de track’ en laat ‘Aan wegen koppelen’ uit om het voetpad naar de ingang te blijven volgen.',
  zh: '在 OsmAnd 中选择「跟随轨迹」，关闭「依附于道路」，沿原轨迹的人行道走到正门。',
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
    en: 'From Rue Wiertz, turn left at 29 Rue Vautier and take the paved footpath before the parking barrier. The GPX track follows the pedestrian signs for the last 20 metres to the main entrance by the dinosaur. Tap the location button in gpx.studio to see where you are on the map.',
    fr: 'En venant de la rue Wiertz, tournez à gauche au 29 rue Vautier et prenez le chemin pavé avant la barrière du parking. Sur les 20 derniers mètres, la trace GPX suit les panneaux piétons jusqu’à l’entrée principale près du dinosaure. Touchez le bouton de localisation dans gpx.studio pour vous situer sur la carte.',
    nl: 'Sla vanaf de Wiertzstraat bij Vautierstraat 29 linksaf en neem het verharde voetpad vóór de slagboom. De GPX-route volgt de laatste 20 meter de voetgangersborden tot de hoofdingang bij het dinosaurusbeeld. Tik in gpx.studio op de locatieknop om te zien waar je bent op de kaart.',
    zh: '从 Rue Wiertz 方向沿 Rue Vautier 走到 29 号，左转后在停车道闸前走铺装人行道。GPX 轨迹沿最后约 20 米的行人标志走到恐龙雕像旁的正门。点击 gpx.studio 的定位按钮可在地图上查看当前位置。',
  },
  'autoworld-brussels': {
    en: 'Cross the pedestrian esplanade to the Autoworld entrance at number 11. Stay clear of the vehicle barriers.',
    fr: 'Traversez l’esplanade piétonne jusqu’à l’entrée d’Autoworld au nº 11. Restez à l’écart des barrières réservées aux véhicules.',
    nl: 'Steek het autovrije plein over naar de ingang van Autoworld op nummer 11. Blijf uit de buurt van de slagbomen voor voertuigen.',
    zh: '穿过步行广场，走到 11 号 Autoworld 游客入口，避开车辆道闸。',
  },
  'house-of-european-history': {
    en: 'Enter Leopold Park at the gate opposite Place Jean Rey. Follow the paved park path to the foot of the central entrance steps of the Eastman building at Rue Belliard 135. The turning near number 133 leads to the accessible parking spaces.',
    fr: 'Entrez dans le parc Léopold par la grille en face de la place Jean Rey. Suivez le chemin pavé jusqu’au pied de l’escalier de l’entrée centrale du bâtiment Eastman, au 135 rue Belliard. Le virage près du nº 133 mène aux places de stationnement réservées.',
    nl: 'Ga het Leopoldpark in via het hek tegenover het Jean Reyplein. Volg het verharde parkpad tot aan de voet van de trap bij de centrale ingang van het Eastmangebouw aan de Belliardstraat 135. De afslag bij nummer 133 leidt naar de parkeerplaatsen voor bezoekers met beperkte mobiliteit.',
    zh: '从 Place Jean Rey 对面的园门进入利奥波德公园，沿园内铺装步道走到 Rue Belliard 135 号 Eastman 大楼公园侧正门的台阶下。约 133 号的转入口通往无障碍停车位。',
  },
  'brussels-tram-museum': {
    en: 'At the Rue du Leybeek corner, follow the museum’s pedestrian path to the entrance at Avenue de Tervuren 364B. Look for the bicycle racks near the entrance and check the museum calendar before setting out.',
    fr: 'À l’angle de la rue du Leybeek, suivez le chemin piéton du musée jusqu’à l’entrée, avenue de Tervueren 364B. Repérez les arceaux à vélos près de l’entrée et consultez le calendrier du musée avant de partir.',
    nl: 'Volg op de hoek met de Leybeekstraat het voetpad van het museum naar de ingang aan de Tervurenlaan 364B. Let op de fietsenstalling bij de ingang en bekijk vóór vertrek de openingskalender.',
    zh: '从 Rue du Leybeek 街角沿馆方人行通道走到 Avenue de Tervuren 364B 游客入口。入口旁有自行车架，出发前请查看馆方开放日历。',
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
  const gpx = 'via' in walk ? walk.gpx : undefined;
  const trackViewer = gpx && `https://gpx.studio${locale === 'en' ? '' : '/' + locale}/embed?options=${encodeURIComponent(JSON.stringify({
    files: [SITE_URL + gpx],
    basemap: 'openStreetMap',
    elevation: { show: false, height: 0 },
    directionMarkers: true,
  }))}`;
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
        (trackViewer || walk.oneClick) ? (
          <>
            <a className={link} href={trackViewer || walk.oneClick}>{routeOptions[locale][0]}</a>
            {gpx && <p><a className={link} href={gpx} download>{downloadTrack[locale]}</a></p>}
            {gpx && <p>{osmandTrackHelp[locale]}</p>}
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
