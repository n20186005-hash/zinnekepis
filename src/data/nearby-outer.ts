import type { Place } from './nearby';

export const outerPlaces: Place[] = [
  {
    slug: 'notre-dame-du-sablon', area: 'marolles', access: 'worship',
    pin: 'Église Notre-Dame au Sablon', street: 'Rue de la Régence',
    source: 'https://www.fondsamiseglisesablon.be/visiter-eglise-sablon/',
    copy: {
      en: ['Notre-Dame au Sablon', 'A Gothic church between the open Grand Sablon and the Petit Sablon garden.', 'The church grew from a chapel associated with the Brussels crossbowmen. Its present Gothic form emerged in the later medieval period.', 'Look for the tall windows and exterior stonework before stepping inside. The stained glass makes the interior a distinct stop when open.', 'Use Rue de la Régence to approach and cross at the marked point if coming from the garden. Check the posted visitor information around services.', 'Try a diagonal view from the Grand Sablon side for the sweep of the building. For glass inside, follow the church’s photography rules.'],
      fr: ['Église Notre-Dame au Sablon', 'Une église gothique entre le Grand Sablon et le jardin du Petit Sablon.', 'L’édifice se développe à partir d’une chapelle liée aux arbalétriers bruxellois. Sa forme gothique actuelle se dessine à la fin du Moyen Âge.', 'Observez les hautes fenêtres et la pierre sculptée. Si l’accès est ouvert, les vitraux justifient une étape à l’intérieur.', 'Approchez par la rue de la Régence et empruntez le passage balisé depuis le jardin. Vérifiez les informations affichées autour des offices.', 'Cherchez un angle depuis le Grand Sablon pour montrer la longueur du bâtiment. Respectez les règles de photographie des vitraux.'],
      nl: ['Onze-Lieve-Vrouw-ter-Zavelkerk', 'Een gotische kerk tussen de Grote Zavel en de tuin van de Kleine Zavel.', 'De kerk groeide uit een kapel van de Brusselse kruisboogschutters. De huidige gotische vorm kreeg gestalte in de late middeleeuwen.', 'Bekijk de hoge vensters en het steenwerk. Bij een geopende kerk vormen de glasramen een apart onderdeel van het bezoek.', 'Kom via de Regentschapsstraat en gebruik de aangegeven oversteek vanaf de tuin. Bekijk hoe de bezoekuren rond de diensten zijn geregeld.', 'Maak vanaf de Grote Zavel een schuin beeld om de lengte te tonen. Volg binnen de regels voor foto’s van glasramen.'],
      zh: ['萨布隆圣母教堂', '大萨布隆广场和小萨布隆花园之间的一座哥特式教堂。', '教堂由与布鲁塞尔弩手行会有关的小礼拜堂发展而来。如今的哥特式形态在中世纪晚期逐步形成。', '先看高窗与石刻。若开放，室内彩色玻璃值得单独留出时间。', '沿摄政街靠近。从小花园过来可走标示的人行过街处，入内前查看礼拜与参观提示。', '从大萨布隆一侧斜拍，可表现建筑的长向。入内拍彩窗时按教堂规定操作。'],
    },
  },
  {
    slug: 'petit-sablon-garden', area: 'marolles', access: 'outdoors',
    mapQuery: 'Square du Petit Sablon, Bruxelles, Belgique',
    pin: 'Square du Petit Sablon', street: 'Square du Petit Sablon',
    source: 'https://sites.heritage.brussels/fr/sites/157',
    photo: {url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Square_du_Petit_Sablon.JPG/1280px-Square_du_Petit_Sablon.JPG', source: 'https://commons.wikimedia.org/wiki/File:Square_du_Petit_Sablon.JPG', credit: 'Q. Keysers', version: '3.0'},
    copy: {
      en: ['Petit Sablon garden', 'A small ornamental garden where figures of trades line the fence.', 'Architect Henri Beyaert designed the nineteenth-century square. Its sculptural programme includes figures of trades and the monument to Counts Egmont and Hoorn.', 'Walk the fence before looking towards the monument. The columns and ironwork vary, and the small figures reward a slower walk.', 'Visit the garden and the church on opposite sides of Rue de la Régence. If garden access changes, the fence figures can be viewed from the public pavement.', 'Use the garden axis for the monument or move along the public side of the fence for individual figures.'],
      fr: ['Jardin du Petit Sablon', 'Un jardin ornemental entouré de statues de métiers sur sa grille.', 'Henri Beyaert conçoit le square au XIXe siècle. Son décor comprend les figures de métiers et le monument aux comtes d’Egmont et de Hornes.', 'Longez la grille avant de regarder vers le monument. Les colonnes et les ferronneries changent d’un motif à l’autre.', 'Le jardin et l’église se font face de part et d’autre de la rue de la Régence. Depuis le trottoir, les figures restent visibles si le jardin est fermé.', 'Prenez l’axe du jardin pour le monument, puis isolez des figures depuis le côté public de la grille.'],
      nl: ['Tuin van de Kleine Zavel', 'Een kleine siertuin met beelden van beroepen langs het hek.', 'Henri Beyaert ontwierp het negentiende-eeuwse plein. Het beeldhouwwerk omvat ambachtsfiguren en het monument voor de graven van Egmont en Hoorn.', 'Loop eerst langs het hek en kijk daarna naar het monument. De kolommen en het smeedwerk hebben verschillende patronen.', 'Combineer kerk en tuin aan weerszijden van de Regentschapsstraat. Bij een gesloten tuin kun je vanaf het trottoir nog naar de beelden kijken.', 'Gebruik de middenas voor het monument en loop voor afzonderlijke figuren langs de openbare zijde van het hek.'],
      zh: ['小萨布隆花园', '沿铁栅栏辨认各行各业的人物雕像，再往中央看纪念碑。', '建筑师亨利·贝亚尔设计了这座十九世纪的小花园。雕塑包括行当人物，以及埃格蒙特和霍恩伯爵纪念像。', '先绕栅栏慢看，不同柱座与锻铁栏的纹样并不相同。最后再望向中央纪念碑。', '花园与教堂隔着摄政街。花园若未开放，仍可从公共人行道观赏栏杆上的小像。', '沿花园中轴拍纪念碑，再到栅栏的公共一侧单独拍人物细节。'],
    },
  },
  {
    slug: 'grand-sablon-antiques-market', area: 'marolles', access: 'outdoors',
    mapQuery: 'Place du Grand Sablon, 1000 Bruxelles, Belgique',
    pin: 'Sablon Antiques Market', street: 'Place du Grand Sablon',
    source: 'https://www.visit.brussels/en/visitors/venue-details.Grand-Sablon-Market.270994', checked: '2026-12-17', manager: 'Ville de Bruxelles / Stad Brussel — Markets',
    copy: {
      en: ['Grand Sablon antiques market', 'Browse antiques at the open square below the Sablon church.', 'The City has hosted the specialist antiques market on Grand Sablon since 1960. It gives the square a different atmosphere from the flea market in the Marolles.', 'Look at how dealers group objects, from small decorative pieces to larger items. The surrounding façades remain visible when the stalls are absent.', 'Check the market schedule before you go. On a non-market day, combine the open square with the church and Petit Sablon garden.', 'Take a broad street scene from the edge. Ask a seller before photographing an individual object or stall.'],
      fr: ['Marché des antiquités du Grand Sablon', 'Un marché d’antiquités sur la place ouverte en contrebas de l’église.', 'La Ville accueille le marché spécialisé au Grand Sablon depuis 1960. Il se distingue du marché aux puces des Marolles.', 'Observez la manière dont les marchands présentent petits objets et pièces plus imposantes. En dehors du marché, la place laisse voir les façades.', 'Vérifiez les horaires du marché avant de partir. Sans marché, associez la place à l’église et au jardin du Petit Sablon.', 'Cadrez l’ensemble depuis le bord de la place. Demandez l’accord avant de photographier un objet ou un stand.'],
      nl: ['Antiekmarkt op de Grote Zavel', 'Bekijk antiek op het open plein onder de Zavelkerk.', 'Sinds 1960 is de Grote Zavel het toneel van de gespecialiseerde antiekmarkt. De markt heeft een andere sfeer dan het Vossenplein in de Marollen.', 'Let op hoe verkopers grote en kleine voorwerpen groeperen. Zonder kramen springen de gevels rondom in het oog.', 'Controleer vooraf wanneer de markt plaatsvindt. Op andere dagen kun je plein, kerk en tuin van de Kleine Zavel combineren.', 'Maak vanaf de rand een ruim straatbeeld. Vraag toestemming voor je een voorwerp of kraam van dichtbij fotografeert.'],
      zh: ['大萨布隆古董市场', '在萨布隆教堂下方的开阔广场上逛专业古董摊。', '该广场自 1960 年举办专业古董市场，与马罗勒的跳蚤市场各有侧重。', '观察商贩如何陈列小摆件和大件古董。没有摊位时，可以沿广场看周边立面。', '出门前先核对开市时间。没有集市的日子，可把广场、教堂和小萨布隆花园连起来游览。', '从边缘拍市场全景。拍单个摊位或物件之前先问摊主。'],
    },
  },
  {
    slug: 'jeu-de-balle-flea-market', area: 'marolles', access: 'outdoors',
    mapQuery: 'Place du Jeu de Balle, 1000 Bruxelles, Belgique',
    pin: 'Place du Jeu de Balle market', street: 'Place du Jeu de Balle',
    source: 'https://www.visit.brussels/en/visitors/venue-details.Flea-market-on-the-Jeu-de-Balle-Square.270993', checked: '2026-12-17', manager: 'Ville de Bruxelles / Stad Brussel — Markets',
    photo: {url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/114_-_Place_du_Jeu_de_Balle_-_Bruxelles.jpg/1280px-114_-_Place_du_Jeu_de_Balle_-_Bruxelles.jpg', source: 'https://commons.wikimedia.org/wiki/File:114_-_Place_du_Jeu_de_Balle_-_Bruxelles.jpg', credit: 'Patrick Despoix'},
    copy: {
      en: ['Place du Jeu de Balle flea market', 'A second-hand market in the heart of the Marolles.', 'The market moved to this square in 1873. The place name recalls the ball games played there before it became known for second-hand trading.', 'Browse across the square and look along the streets that feed into it. Market days give a different view of the neighbourhood than the empty square.', 'Check the market hours and approach along Rue Blaes or Rue Haute. Leave room for people handling goods.', 'Start with a wide scene from the edge. Ask before photographing sellers or the contents of a particular stall.'],
      fr: ['Marché aux puces du Jeu de Balle', 'Le marché de seconde main au cœur des Marolles.', 'Le marché s’installe sur cette place en 1873. Son nom rappelle les jeux de balle qui précèdent sa vocation de marché de seconde main.', 'Traversez le marché, puis regardez les rues qui y débouchent. Les étals donnent une autre lecture du quartier qu’une place vide.', 'Consultez les horaires du marché et arrivez par la rue Blaes ou la rue Haute. Laissez la place aux personnes qui manipulent des objets.', 'Photographiez la scène depuis le bord. Demandez l’accord avant de photographier vendeurs ou marchandises de près.'],
      nl: ['Vlooienmarkt op het Vossenplein', 'Een tweedehandsmarkt in het hart van de Marollen.', 'De markt verhuisde in 1873 naar dit plein. De Franse naam verwijst naar de balspelen die aan de tweedehandshandel voorafgingen.', 'Loop over het plein en kijk de zijstraten in. Met marktkramen ziet deze buurt er heel anders uit dan op een leeg plein.', 'Bekijk de openingstijden van de markt en kom via de Blaesstraat of Hoogstraat. Geef mensen die spullen dragen voldoende ruimte.', 'Begin met een breed beeld aan de rand. Vraag toestemming voor foto’s van individuele verkopers en kramen.'],
      zh: ['马罗勒旧货市场', '在马罗勒街区中心逛二手市场，看老物件和周边街道。', '市场于 1873 年移到这里。广场法语名中的球戏指的是旧货交易之前当地曾有的活动。', '沿摊位走过广场，再看接入广场的几条街。摆摊时和空场时，能看到不同的街区面貌。', '按开市时间安排到访，可走布莱斯街或高街靠近。遇到搬运货品的人，请给他们留空间。', '先在广场边缘拍整体。拍人像、单个摊位或物件前先征询对方。'],
    },
  },
];
