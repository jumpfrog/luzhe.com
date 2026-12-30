export const REGIONS = [
  {
    slug: "north",
    name: "North China",
    heroKey: "jinshanling-simatai-hero.jpg",
    blurb: "The Great Wall ridges around Beijing and Hebei, where history meets the most recognisable hike in China.",
  },
  {
    slug: "northeast",
    name: "Northeast China",
    heroKey: "changbai-mountain-hero.jpg",
    blurb: "Volcanic lakes, border landscapes and short alpine seasons in Jilin and the northeast.",
  },
  {
    slug: "east",
    name: "East China",
    heroKey: "huangshan-hero.jpg",
    blurb: "Granite peaks, sacred mountains and tea-country trails within easy reach of Shanghai, Hangzhou and Fuzhou.",
  },
  {
    slug: "central",
    name: "Central China",
    heroKey: "zhangjiajie-hero.jpg",
    blurb: "Sandstone pillars, grass ridges and golden summits across Hunan, Jiangxi and Henan.",
  },
  {
    slug: "south",
    name: "South China",
    heroKey: "maclehose-trail-hero.jpg",
    blurb: "Coastal Hong Kong, Guangxi rice terraces and the karst rivers around Guilin and Yangshuo.",
  },
  {
    slug: "southwest",
    name: "Southwest China",
    heroKey: "tiger-leaping-gorge-hero.jpg",
    blurb: "China's deepest mountain country: Yunnan and Sichuan snow peaks, gorges and Tibetan villages.",
  },
  {
    slug: "northwest",
    name: "Northwest China",
    heroKey: "mount-hua-hero.jpg",
    blurb: "Steep granite, dry ridges and historic mountain routes in Shaanxi and the northwest.",
  },
];

export const DESTINATIONS = [
  {
    id: "zhangjiajie",
    name: "Zhangjiajie",
    regionSlug: "central",
    routeIds: [1, 5],
    heroKey: "zhangjiajie-hero.jpg",
    galleryKeys: ["gallery/zhangjiajie-1.jpg", "gallery/zhangjiajie-2.jpg"],
    intro:
      "Zhangjiajie is the base for two very different days: the sandstone pillars of Wulingyuan and the cliff walkways of Tianmen Mountain. Treat the city as a gateway, not just a hotel stop.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Wulingyuan town is the better base for the national park: hotels and restaurants sit near the East Gate, and you can leave for the first shuttle without crossing the city. Zhangjiajie city suits Tianmen Mountain, the railway station and late arrivals. Eat Hunan and Tujia dishes such as sanxiaguo, cured pork with bamboo shoots and wild vegetables; pack lunch and water for the park, where food stops are limited and crowded.",
      },
      {
        heading: "Move through the landscape",
        text: "Fly into Zhangjiajie Hehua Airport or arrive by high-speed rail at Zhangjiajie West. In Wulingyuan, plan around the five gates rather than road distance: use the Forest Park South Gate for Huangshi Village and Golden Whip Stream, and the East Gate for the Bailong Elevator, Yuanjiajie and Tianzi Mountain. Keep Tianmen Mountain on a separate day; it is in the city, not inside the national park.",
      },
      {
        heading: "Book, buy and stay for the evening",
        text: "Buy the four-day single ticket (CNY 165) or ticket-plus-shuttle bundle (CNY 236), and carry your passport. Cableways and the Bailong Elevator are extra. Stock snacks and rain gear before entering, and look for Tujia brocade, tea and dried mountain foods in Wulingyuan. Finish with a walk beside the Suoxi River; after rain, set an early alarm for mist on the ridges.",
      },
    ],
    comments: [
      {
        text: "A Tianmen hiker reports that cable-car route assignments can change with weather and maintenance; check the current A/B/C status before buying a ticket.",
        author: "2bulu community",
        source: "2bulu field report · 2025",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=75971056",
      },
      {
        text: "A four-day Zhangjiajie report warns that Bailong Elevator queues build quickly after 09:00; enter early or start from another gate.",
        author: "8264 community",
        source: "8264 Zhangjiajie route report",
        url: "https://www.8264.com/wenzhang/4454460.html",
      },
    ],
  },
  {
    id: "jinshanling-simatai",
    name: "Jinshanling–Simatai",
    regionSlug: "north",
    routeIds: [2],
    heroKey: "jinshanling-simatai-hero.jpg",
    galleryKeys: ["gallery/jinshanling-simatai-1.jpg", "gallery/jinshanling-simatai-2.jpg"],
    intro:
      "The Jinshanling–Simatai corridor is the Great Wall as most travellers imagine it: steep watchtowers, broken ramparts and a ridge that runs to the horizon.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Gubei Water Town has the widest choice of hotels and restaurants, and puts Simatai and its cable car within easy reach. Jinshanling village is quieter and better for a sunrise start. Eat a proper breakfast in Beijing or Gubei, then carry lunch, salty snacks and at least two litres of water: there is no dependable meal stop once you are on the wall.",
      },
      {
        heading: "Move through the landscape",
        text: "A private driver is the most reliable way from Beijing, usually two to two and a half hours each way. Walk only on officially open sections: start at Jinshanling for the long ridge, continue toward Simatai if the connecting path is open, or use Simatai’s cable car for a shorter visit. Arrange your pickup at the finish before you start; public buses do not fit a point-to-point traverse.",
      },
      {
        heading: "Book, buy and linger",
        text: "Reserve Jinshanling (CNY 65 peak / 55 off-season) and Simatai (CNY 40) separately through official channels, and carry your passport. Simatai’s cable car is CNY 90 one-way or CNY 160 round-trip. Morning light is best from Jinshanling looking east, while sunset and the seasonal night visit belong to Simatai. Stay overnight at Gubei Water Town and add a hot-spring evening if the weather turns.",
      },
    ],
    comments: [
      {
        text: "A Jinshanling walker recommends starting before 09:00 and carrying two litres of water; the wall has little shade and long exposed stair sections.",
        author: "8264 community",
        source: "8264 Jinshanling experience report",
        url: "https://www.8264.com/youji/5372293.html",
      },
      {
        text: "A day-trip guide notes that public-bus return times do not suit a full Jinshanling–Simatai traverse; a pre-arranged driver avoids a late finish.",
        author: "Mafengwo community",
        source: "Mafengwo Jinshanling–Simatai guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/388047.html",
      },
    ],
  },
  {
    id: "huangshan",
    name: "Huangshan",
    regionSlug: "east",
    routeIds: [3],
    heroKey: "huangshan-hero.jpg",
    galleryKeys: ["gallery/huangshan-1.jpg", "gallery/huangshan-2.jpg"],
    intro:
      "Huangshan is a mountain of stone stairways, wind-shaped pines and sudden cloud seas. The best visit is built around one night near the summit and an early start.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Tangkou at the south gate is the practical base for arrival night, with Hui-style restaurants serving stinky mandarin fish, bamboo shoots and cured ham. A summit hotel near Beihai, Paiyun or Baiyun is expensive but gives you a realistic sunrise; book early for clear-weather weekends. Carry lunch and water for Day 1, because summit meals are limited and costly.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Huangshan North, then a bus or taxi to Tangkou and the scenic shuttle to Yungu or Yuping. Start with Shixin Peak and Beihai, descend into West Sea Grand Canyon if it is open, and sleep near the summit. The next morning walk to a nearby sunrise viewpoint before Tianyou-bound crowds arrive; add Tiandu Peak only with its separate reservation, and remember that Lianhua Peak is closed for rotation.",
      },
      {
        heading: "Book, buy and linger",
        text: "Tickets are CNY 190 regular or CNY 150 winter and allow three days of multiple entry; arrive before the 15:00 hiking-gate deadline. Cableways and shuttles cost extra. Buy Huangshan Maofeng tea and She inkstones in Tunxi Old Street rather than carrying them up. After the summit crowds leave, walk a quiet ridge at dusk, then reward yourself with a Hui dinner back in Tangkou.",
      },
    ],
    comments: [
      {
        text: "A two-day full-hike report walks in from the west gate and sleeps near the south gate, using the cableway when the legs run out.",
        author: "2bulu community",
        source: "2bulu Huangshan full-hike report",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=75991413",
      },
      {
        text: "A three-day Huangshan report says West Sea Grand Canyon is the highlight, but the main stairways slow to a queue by mid-morning.",
        author: "8264 community",
        source: "8264 Huangshan three-day report",
        url: "https://www.8264.com/wenzhang/4384137.html",
      },
    ],
  },
  {
    id: "tiger-leaping-gorge",
    name: "Tiger Leaping Gorge",
    regionSlug: "southwest",
    routeIds: [4],
    heroKey: "tiger-leaping-gorge-hero.jpg",
    galleryKeys: ["gallery/tiger-leaping-gorge-1.jpg", "gallery/tiger-leaping-gorge-2.jpg"],
    intro:
      "Tiger Leaping Gorge is China’s most accessible world-class trek: villages, guesthouses and a high trail above one of the deepest gorges on earth.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Start at Qiaotou and sleep on the trail, not in Lijiang. Naxi Family and Tea Horse work for a shorter first day, while Halfway Guesthouse is the classic overnight stop with the best terrace view. Guesthouses cook simple Naxi and Tibetan meals—fried rice, noodle soup, yak or pork, vegetables and eggs. Carry cash and snacks; village shops are basic and prices rise with distance from Qiaotou.",
      },
      {
        heading: "Move through the landscape",
        text: "Buses and private cars reach Qiaotou in about two hours from Lijiang or Shangri-La. Walk through the village to Naxi Family, climb the 28 Bends, then continue past Tea Horse to Halfway. The next morning descend through the terraces to Tina’s, where a shared shuttle connects to Qiaotou, Daju or onward to Shangri-La. The Middle Gorge ladders are a separate side trip; go only if local notices say the section is open.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "The gorge ticket is CNY 45 and no guide is required for the High Trail. Carry your passport, enough cash for beds and meals, and water from Lijiang or Qiaotou. Sunrise from the Halfway terrace is the photographic highlight, when the Haba peaks are usually clearest. Leave time for a slow breakfast and the view rather than racing the trail.",
      },
    ],
    comments: [
      {
        text: "A 2026 hiker describes the High Trail as a well-marked, dramatic section of about 10 km and recommends an early start to avoid the afternoon heat.",
        author: "2bulu community",
        source: "2bulu High Trail report · September 2026",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=76070489",
      },
      {
        text: "A one-day report says fit hikers can shortcut from Tea Horse, but most walkers prefer sleeping at Halfway and splitting the trek over two days.",
        author: "8264 community",
        source: "8264 High Trail one-day report",
        url: "https://www.8264.com/youji/5630707.html",
      },
      {
        text: "A Lvye thread on the gorge stresses that guesthouse transport and the Middle Gorge side paths are separate arrangements, so confirm both locally.",
        author: "Lvye community",
        source: "Lvye Tiger Leaping Gorge thread",
        url: "https://www.lvye.cn/community/2293/thread/1225895.html",
      },
    ],
  },
  {
    id: "halfway-village",
    name: "Halfway Village",
    regionSlug: "southwest",
    routeIds: [4],
    heroKey: "gallery/tiger-leaping-gorge-2.jpg",
    galleryKeys: ["gallery/tiger-leaping-gorge-1.jpg", "gallery/tiger-leaping-gorge-2.jpg"],
    intro:
      "Halfway is the night on the High Trail that everyone remembers: a simple guesthouse terrace, a hot meal and the Haba snow peaks across the gorge.",
    sections: [
      {
        heading: "Eat, sleep and recharge",
        text: "Rooms are basic, but the terrace is the reason to stay. Order a hot dinner of fried rice, noodles or shared dishes, keep a headlamp handy and carry small notes for meals and drinks. Naxi Family and Tea Horse guesthouses give you alternatives if you want a shorter first day; Halfway rooms fill in the dry season, so book by phone or WeChat and confirm luggage transfer before leaving Qiaotou.",
      },
      {
        heading: "Walk in and walk out",
        text: "You reach Halfway after the 28 Bends and the high trail villages, usually in the afternoon. The next morning’s walk to Tina’s is shorter and largely downhill, passing terraces and a waterfall. Start after breakfast to catch the clearest light on the snow peaks, then arrange a shared ride from Tina’s to Qiaotou, Daju or Shangri-La.",
      },
      {
        heading: "Spend little, linger longer",
        text: "There are no ATMs or card readers to rely on. Buy water and snacks in Qiaotou, keep cash for the guesthouse, and plan to spend the evening on the terrace rather than rushing to a phone screen. Wi-Fi and power can be unreliable; a power bank and a warm layer matter more than a signal.",
      },
    ],
    comments: [
      {
        text: "Several walkers on a 2026 High Trail report call the Halfway terrace the best overnight view of the trek, especially at sunrise.",
        author: "2bulu community",
        source: "2bulu High Trail report · September 2026",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=76070489",
      },
      {
        text: "A two-day guide recommends booking Halfway ahead in the dry season and carrying cash for meals and shared transport.",
        author: "Mafengwo community",
        source: "Mafengwo two-day Tiger Leaping Gorge guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/11332.html",
      },
    ],
  },
  {
    id: "mount-tai",
    name: "Mount Tai",
    regionSlug: "east",
    routeIds: [6],
    heroKey: "mount-tai-hero.jpg",
    galleryKeys: ["gallery/mount-tai-1.jpg", "gallery/mount-tai-2.jpg"],
    intro:
      "Mount Tai is China’s classic cultural sunrise climb: a long stone stairway, temples and inscriptions, and a summit that fills with headlamps before dawn.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Tai’an city is the base. Stay near Hongmen for the traditional night climb, or near Tianwaicun for the bus and cable car. Start with a Shandong breakfast of griddle pancakes, stuffed buns and millet porridge; along the route, stalls sell water, tea, instant noodles and snacks at rising prices. Carry electrolytes and high-energy food, and bring cash or a charged phone for small purchases.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Tai’an and a taxi to Hongmen or Tianwaicun. The full foot route climbs through Zhongtianmen and Nantianmen to Yuhuangding; the bus-and-cable version cuts the climb to two to three hours. Most night hikers start late in the evening and aim to reach the summit 60–90 minutes before sunrise. Visit Daimiao Temple in the city if you want the historical context before climbing.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "The ticket is CNY 115; reserve up to seven days ahead and use the manual verification lane with your passport. Cable cars and shuttles are extra. Buy gloves, a headlamp or warm layers in Tai’an if you are underprepared, and save money for summit tea rather than expensive souvenirs. Sunrise is forecast-dependent; if cloud wins, explore the summit temples and inscriptions before descending.",
      },
    ],
    comments: [
      {
        text: "A night-climb guide advises checking the sunrise time and timing your start so you do not wait for hours in the summit cold.",
        author: "Mafengwo community",
        source: "Mafengwo Mount Tai night-climb guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/386655.html",
      },
      {
        text: "A practical guide notes that the Tianwaicun bus and cable car make the easiest descent after a night on the stairs.",
        author: "Mafengwo community",
        source: "Mafengwo Mount Tai practical guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/11103.html",
      },
    ],
  },
  {
    id: "mount-hua",
    name: "Mount Hua",
    regionSlug: "northwest",
    routeIds: [7],
    heroKey: "mount-hua-hero.jpg",
    galleryKeys: ["gallery/mount-hua-1.jpg", "gallery/mount-hua-2.jpg"],
    intro:
      "Mount Hua is the most vertical of China’s sacred mountains: chain-lined stairways, granite spires and the optional Changkong Plank Road above a long drop.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Huayin city is the base, with Shaanxi noodle shops, roujiamo and breakfast soups near the station and visitor centre. Stay overnight if you want an early Yuquan Courtyard start; book a summit hotel if sunrise matters and you do not want to climb in the dark. Carry 1.5–2 litres of water and high-energy snacks, because mountain restaurants are limited and expensive.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Huashan North, then a shuttle or taxi to the visitor centre. The traditional foot route begins at Yuquan Courtyard and climbs past Thousand Feet Banner, Hundred Feet Gorge and Laojun’s Ploughing Ditch to North Peak and Canglong Ridge. For a shorter summit day, take the West Peak cableway and hike between the peaks; the Changkong Plank Road is optional and closes in bad weather.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Tickets are CNY 160 peak or CNY 100 off-season, reserved up to ten days ahead with your passport. Cable cars, shuttles and the plank road cost extra. Buy gloves and water in Huayin rather than carrying heavy souvenirs up the stairs. Night hikers reach the East Peak for sunrise; if you are afraid of heights, skip the plank road and enjoy the chain-lined paths and summit views instead.",
      },
    ],
    comments: [
      {
        text: "A night-climb report says the chain sections are slow and crowded after midnight; gloves and a headlamp make a bigger difference than light shoes.",
        author: "8264 community",
        source: "8264 Mount Hua night-climb report",
        url: "https://www.8264.com/youji/1558928.html",
      },
      {
        text: "A one-day route guide recommends choosing the West Peak cableway for a first visit and treating the plank road as an optional extra.",
        author: "Mafengwo community",
        source: "Mafengwo Mount Hua one-day guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/423555.html",
      },
    ],
  },
  {
    id: "yading",
    name: "Yading",
    regionSlug: "southwest",
    routeIds: [8],
    heroKey: "yading-hero.jpg",
    galleryKeys: ["gallery/yading-1.jpg", "gallery/yading-2.jpg"],
    intro:
      "Yading is a high-altitude pilgrimage landscape of three sacred snow peaks, turquoise lakes and boardwalks above 4,000 metres.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Shangri-La Town (Riwa) is the best base: it is closest to the gate, has the widest range of hotels and restaurants, and gives you a shorter morning transfer. Eat Tibetan and Sichuan dishes—yak hotpot, tsampa, butter tea, mushroom soup—but keep meals light at altitude. Pack lunch, water and snacks for the long-route day; food inside the reserve is limited and expensive.",
      },
      {
        heading: "Move through the landscape",
        text: "Fly to Daocheng Yading Airport or drive from Chengdu or Kangding for a gradual ascent. Use Day 1 for the short Chonggu Temple and Pearl Lake walk, then sleep in Riwa. On Day 2, take the park bus to Zhaguanbeng, transfer to Longlongba, and walk or ride the electric cart to Luorong Pasture before climbing slowly to Milk Lake and Five Color Lake, if the route is open and you feel well.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Tickets are CNY 146 plus the CNY 120 sightseeing bus and optional CNY 80 electric cart. Carry your passport for the real-name reservation, and remember that the long route closes in winter for snow and ice. Buy water, snacks and rain gear in Riwa. Autumn mornings give the clearest views; bring a polarising filter, gloves and sunscreen, and treat a calm pace as part of the experience.",
      },
    ],
    comments: [
      {
        text: "A ticket FAQ reminds visitors that the park uses real-name booking and that the Longlongba transfer and electric cart are separate steps from the entrance ticket.",
        author: "8264 community",
        source: "8264 Yading ticket and transport FAQ",
        url: "https://www.8264.com/wenda/4314887.html",
      },
      {
        text: "A transport guide recommends sleeping in Riwa and starting early; the long-route day is limited by altitude rather than distance.",
        author: "Mafengwo community",
        source: "Mafengwo Daocheng Yading transport guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/16899.html",
      },
    ],
  },
  {
    id: "mount-emei",
    name: "Mount Emei",
    regionSlug: "southwest",
    routeIds: [9],
    heroKey: "mount-emei-hero.jpg",
    galleryKeys: ["gallery/mount-emei-1.jpg", "gallery/mount-emei-2.jpg"],
    intro:
      "Mount Emei combines Buddhist temples, cloud forest and a golden summit above Sichuan. It works as a one-day cable-assisted visit or a two-day climb.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Baoguo Temple at the foot is the best base for buses, luggage storage and an early start. Try Emei tofu, snow konjac, bamboo shoots and temple vegetarian meals; carry water and snacks for the climb. Mid-mountain temple guesthouses suit the full hike, while Golden Summit hotels are expensive but give you the only easy sunrise without a pre-dawn ascent.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Emeishan Station and a bus or taxi to Baoguo Temple. For a one-day summit visit, ride the scenic bus to Leidongping, walk to the Jinding cableway and check the last bus time before going up. For the classic two-day hike, walk from Baoguo through Qingyin Pavilion and the middle-mountain temples, sleep overnight, then continue to Leidongping and the Golden Summit.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Tickets are CNY 160 peak or CNY 110 off-season and valid for two days; cable cars and buses cost extra. Buy water and snacks in Baoguo, and do not buy food to feed the macaques—keep snacks sealed and out of sight. Sunrise and the cloud sea are never guaranteed, but the chance is worth an overnight; watch monkeys from a distance, walk the misty forest trails and try a temple vegetarian meal.",
      },
    ],
    comments: [
      {
        text: "An Emei climbing report recommends checking the last scenic bus from Leidongping before going up; missing it turns a day trip into an unplanned overnight.",
        author: "8264 community",
        source: "8264 Mount Emei climbing report",
        url: "https://www.8264.com/youji/5630104.html",
      },
      {
        text: "A two-day guide splits the trip between a Baoguo base and a mid-mountain temple stay, using the cableway for the final summit climb.",
        author: "Mafengwo community",
        source: "Mafengwo Mount Emei two-day itinerary",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/40920.html",
      },
    ],
  },
  {
    id: "wugong-mountain",
    name: "Wugong Mountain",
    regionSlug: "central",
    routeIds: [10],
    heroKey: "wugong-mountain-hero.jpg",
    galleryKeys: ["gallery/wugong-mountain-1.jpg", "gallery/wugong-mountain-2.jpg"],
    intro:
      "Wugong Mountain is a rolling grass ridge above the tree line, made for a two-day ridge walk, designated camping and sunrise above the clouds.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Pingxiang city has the best hotels and Pingxiang rice noodles; the scenic-area entrance is convenient for an early start. On the ridge, Fayunjie and Guanyindang have designated campsites and basic guesthouses—book ahead for autumn weekends or rent a tent rather than carrying one. Guesthouse meals are simple Jiangxi cooking: chicken soup, smoked meat, tofu and vegetables. Carry snacks, electrolytes and at least two litres of water.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Pingxiang North; recent reports cite a scenic-area bus for about CNY 27, departing roughly every 30 minutes. The classic reverse route starts at Longshan Village and climbs through Erzitou to Fayunjie, then crosses Juewang Slope and Diaomazhuang to Jinding. The softer version uses the scenic-area cable cars to reach the ridge and walks between Jinding and Diaomazhuang.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "The ticket is CNY 70 peak or CNY 60 off-season, plus the CNY 20 shuttle; cable cars cost extra. Buy camping supplies and water in Pingxiang or Longshan, carry cash, and camp only in designated areas. Sunrise over the grass ridge and a night under the stars are the rewards; avoid May Day and National Day, when the ridge becomes a queue.",
      },
    ],
    comments: [
      {
        text: "A transport report warns that the ridge is exposed to sudden storms and recommends checking the forecast before leaving Fayunjie.",
        author: "8264 community",
        source: "8264 Wugong Mountain transport report",
        url: "https://www.8264.com/youji/5600234.html",
      },
      {
        text: "A ticket and cable-car report says the scenic-area route is much easier than the full reverse traverse, especially in bad weather.",
        author: "8264 community",
        source: "8264 Wugong Mountain ticket report",
        url: "https://www.8264.com/youji/5600140.html",
      },
      {
        text: "A 2bulu trip listing for a Wugong ridge route notes that the outing suits fit hikers with camping experience and asks participants to carry suitable gear.",
        author: "2bulu community",
        source: "2bulu Wugong Mountain outing listing",
        url: "https://www.2bulu.com/event/d-7350315.htm",
      },
    ],
  },
  {
    id: "longshan-village",
    name: "Longshan Village",
    regionSlug: "central",
    routeIds: [10],
    heroKey: "gallery/wugong-mountain-1.jpg",
    galleryKeys: ["gallery/wugong-mountain-1.jpg", "gallery/wugong-mountain-2.jpg"],
    intro:
      "Longshan Village is the quiet trailhead for Wugong’s classic reverse traverse: a forest climb out of the village and onto the open grass ridge.",
    sections: [
      {
        heading: "Eat, sleep and start early",
        text: "Guesthouses in Longshan are basic but convenient for a dawn start. Eat a simple breakfast, fill water bottles and buy snacks before leaving; the first hours are a sustained forest climb with few views. Pingxiang city is the better base for a proper meal and hotel the night before, then take the scenic-area bus or a taxi to the village.",
      },
      {
        heading: "Climb to the ridge",
        text: "From Longshan, the trail climbs through forest toward Erzitou and Fayunjie, where the trees give way to open grass. Arrange your return pickup at the Jinding side before you leave, because the route finishes at a different entrance. Carry cash, a rain shell and a warm layer; once you are on the ridge, escape options are limited and weather changes quickly.",
      },
      {
        heading: "Spend the night on the meadow",
        text: "Fayunjie has designated campsites and basic guesthouses. Rent a tent if you do not want to carry one, and keep food and rubbish sealed. The evening light on the grass ridge is the reward for the climb; sunrise is best from the campsite or a short walk along the ridge.",
      },
    ],
    comments: [
      {
        text: "A route guide recommends the Longshan start for a quieter ridge and warns that the forest climb is longer than it looks on the map.",
        author: "Mafengwo community",
        source: "Mafengwo Wugong Mountain two-day guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/422471.html",
      },
      {
        text: "A transport report notes that finishing at Jinding requires a pre-arranged pickup or a scenic-area shuttle, not a casual roadside taxi.",
        author: "8264 community",
        source: "8264 Wugong Mountain transport report",
        url: "https://www.8264.com/youji/5600234.html",
      },
    ],
  },
  {
    id: "yubeng-village",
    name: "Yubeng Village",
    regionSlug: "southwest",
    routeIds: [11],
    heroKey: "yubeng-hero.jpg",
    galleryKeys: ["gallery/yubeng-1.jpg", "gallery/yubeng-2.jpg"],
    intro:
      "Yubeng is a pair of Tibetan villages beneath Meili Snow Mountain, reached on foot and explored through the Sacred Waterfall, Ice Lake and Ninong canyon.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Upper Yubeng is closer to the Sacred Waterfall and Ice Lake; Lower Yubeng is closer to the Ninong exit. Guesthouses are basic, so expect cold rooms, shared bathrooms and unreliable power or Wi-Fi. Menus are simple Tibetan fare—yak meat, butter tea, tsampa, noodles, potatoes and wild mushrooms—and shrink when supplies run low. Carry cash, snacks and electrolytes for several days.",
      },
      {
        heading: "Move through the landscape",
        text: "Travel from Shangri-La or Lijiang to Deqin or Feilai Temple, then take the current scenic shuttle to the trailhead. Walk over the Nanzong Pass into Upper Yubeng, use Day 2 for the Sacred Waterfall and Day 3 for Ice Lake, then leave down the Ninong canyon. Access and road works change frequently; confirm the current entry and exit points with your guesthouse or transport contact before booking.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "The Yubeng ticket is CNY 55 and the scenic shuttle is CNY 75 one-way; carry your passport for guesthouse registration. A guide is not legally required for the standard route but is recommended for a first high-altitude trek. Buy microspikes, a dry bag and snacks in Deqin or Shangri-La, and keep one buffer day for snow, ice or landslides. Sunrise on Meili from Feilai Temple is the classic photograph.",
      },
    ],
    comments: [
      {
        text: "A February 2026 Yubeng report describes road and shuttle arrangements as unsettled; travellers were advised to confirm the current trailhead before leaving Deqin.",
        author: "8264 community",
        source: "8264 Yubeng report · February 2026",
        url: "https://www.8264.com/youji/5630837.html",
      },
      {
        text: "A March 2026 report recommends keeping a spare weather day and carrying microspikes; snow and ice can change the route from easy walking to a slow, cautious day.",
        author: "8264 community",
        source: "8264 Yubeng report · March 2026",
        url: "https://www.8264.com/youji/5630420.html",
      },
    ],
  },
  {
    id: "deqin-feilai-temple",
    name: "Deqin & Feilai Temple",
    regionSlug: "southwest",
    routeIds: [11],
    heroKey: "gallery/yubeng-2.jpg",
    galleryKeys: ["gallery/yubeng-1.jpg", "gallery/yubeng-2.jpg"],
    intro:
      "Feilai Temple and Deqin are the gateway to Yubeng and the best place to watch first light hit the Meili Snow Mountain range.",
    sections: [
      {
        heading: "Sleep, eat and acclimatise",
        text: "Feilai Temple has the classic sunrise view and a cluster of guesthouses and simple restaurants; Deqin town has more services and a lower altitude. Eat Tibetan noodles, yak dishes and hot soup, drink water steadily and avoid rushing straight into Yubeng after a long drive. Keep a buffer night here for weather delays and for another chance at a clear Meili sunrise.",
      },
      {
        heading: "Move into the mountains",
        text: "Buses and private cars reach Feilai Temple and Deqin from Shangri-La or Lijiang. The scenic shuttle to the Yubeng trailhead leaves from the gateway area; confirm the current pickup point and road status locally. The viewing platform at Feilai Temple is the main sunrise spot, while the road toward Ninong is the usual exit from the valley.",
      },
      {
        heading: "Buy supplies and enjoy the view",
        text: "Buy microspikes, a headlamp, a dry bag and snacks here or in Shangri-La; supplies inside Yubeng are limited. Carry cash for guesthouses and shared transport, and keep your passport handy. The best enjoyment is slow: arrive before sunset, wake before dawn and watch the light move across Meili from the viewing platform.",
      },
    ],
    comments: [
      {
        text: "A Yubeng transport guide treats Feilai Temple as the practical overnight before entering the valley and warns that shuttle details change with road works.",
        author: "Mafengwo community",
        source: "Mafengwo Yubeng transport guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/449219.html",
      },
      {
        text: "A 2026 trip report recommends keeping a spare morning at Feilai Temple; cloud can hide Meili for days and clear out quickly.",
        author: "8264 community",
        source: "8264 Yubeng report · February 2026",
        url: "https://www.8264.com/youji/5630837.html",
      },
    ],
  },
  {
    id: "changbai-mountain",
    name: "Changbai Mountain",
    regionSlug: "northeast",
    routeIds: [12],
    heroKey: "changbai-mountain-hero.jpg",
    galleryKeys: ["gallery/changbai-mountain-1.jpg", "gallery/changbai-mountain-2.jpg"],
    intro:
      "Changbai Mountain is a volcanic crater landscape centred on Heaven Lake. It is a scenic-area visit rather than a backcountry trek, and the weather decides whether the lake appears.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Base in Erdaobaihe for the North Slope and Songjianghe for the West Slope, or Changbai county for the seasonal South Slope. Try Korean-Chinese cold noodles, barbecue, iron-pot stew, kimchi and wild mountain vegetables. Food inside the scenic areas is expensive and limited, so pack water, snacks and a lunch; stay two nights if Heaven Lake is the priority and keep a spare morning for cloud.",
      },
      {
        heading: "Move through the landscape",
        text: "Fly to Changbaishan Airport or take a high-speed train to Changbaishan Station for the North Slope. Use the eco bus to the transfer point and the Tianchi shuttle to the crater rim when it runs. The North Slope combines the lake with the Changbai Waterfall, Green Abyss Pool and Small Tianchi; the West Slope adds the alpine garden and a 1,442-step climb to a higher viewpoint.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Tickets are CNY 105 plus the CNY 85 eco bus, with the Tianchi shuttle charged separately; reservations are real-name and timed. Carry your passport because this is a border region. Buy warm layers, rain gear and snacks in the gateway town. Go early for the clearest lake views, photograph alpine flowers in July and August, and enjoy hot-spring hotels in winter when snow closes the higher paths.",
      },
    ],
    comments: [
      {
        text: "A North Slope report recommends arriving early and carrying a windproof layer even in summer; the crater rim is much colder than the gateway town.",
        author: "8264 community",
        source: "8264 Changbai North Slope report",
        url: "https://www.8264.com/youji/5456258.html",
      },
      {
        text: "A comparison of the slopes notes that the West Slope’s 1,442 steps are steeper but give a higher lake viewpoint, while the South Slope is seasonal and border-sensitive.",
        author: "8264 community",
        source: "8264 Changbai slopes comparison",
        url: "https://www.8264.com/youji/1723604.html",
      },
    ],
  },
  {
    id: "siguniang",
    name: "Siguniang",
    regionSlug: "southwest",
    routeIds: [13],
    heroKey: "siguniang-dafeng-hero.jpg",
    galleryKeys: ["gallery/siguniang-dafeng-1.jpg", "gallery/siguniang-dafeng-2.jpg"],
    intro:
      "Siguniang is the gateway to the Four Girls Mountain range: a high town for acclimatisation, three scenic valleys and guided snow peaks above 5,000 metres.",
    sections: [
      {
        heading: "Sleep, eat and acclimatise",
        text: "Sleep in Siguniang Town at around 3,200 metres before any summit attempt. Hotels and restaurants are simple but adequate; eat yak hotpot, Tibetan noodles, tsampa and Sichuan dishes, avoid alcohol on the first night and drink water steadily. Base-camp food is basic, so bring electrolytes and easy-to-eat snacks even if your guide provides meals.",
      },
      {
        heading: "Move into the valleys and peaks",
        text: "Travel from Chengdu by private car or long-distance bus; the drive takes four to five hours over high passes. Use the scenic-area bus for Changpinggou or Shuangqiaogou, and meet your guide in town for DaFeng registration. The DaFeng climb takes three days: road day, trek to base camp, then a pre-dawn summit push and descent.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Buy the scenic ticket and bus from the official platform, then pay for the licensed guide and mountaineering registration; independent summit attempts are not allowed. Rent technical gear through your guide and buy snacks and water in town. Photograph the surrounding peaks from base camp in the afternoon and the ridge at dawn, keeping spare batteries warm inside your jacket.",
      },
    ],
    comments: [
      {
        text: "A 2bulu community report on the DaFeng summit-return route stresses that the climb is guided and that the long day is defined by altitude and weather, not technical difficulty.",
        author: "2bulu community",
        source: "2bulu Siguniang DaFeng report",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=75983901",
      },
      {
        text: "A 2bulu summit-return track records roughly 15 km and more than 1,700 m of ascent; the recorder’s line shows why a base-camp night and early start are standard.",
        author: "2bulu track recorder",
        source: "2bulu DaFeng track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=NOGLQ2cgLzPp%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
  {
    id: "changpinggou",
    name: "Changpinggou",
    regionSlug: "southwest",
    routeIds: [14],
    heroKey: "changchuanbi-hero.jpg",
    galleryKeys: ["gallery/changchuanbi-1.jpg", "gallery/changchuanbi-2.jpg"],
    intro:
      "Changpinggou is the long forested valley beneath Siguniang’s peaks and the starting point for the classic Changchuanbi traverse to Bipenggou.",
    sections: [
      {
        heading: "Eat, sleep and pack for the valley",
        text: "Stock up on breakfast food, instant meals and high-energy snacks in Siguniang Town before entering. Night one on the traverse is around Muluozi, where you camp or stay at a lodge arranged by your guide. Carry a warm sleeping bag, insulating mat and a stove/fuel plan confirmed in advance; water comes from streams, so bring a filter or purification tablets.",
      },
      {
        heading: "Walk the valley and cross the pass",
        text: "Enter Changpinggou early and walk past the boardwalk crowds toward Muluozi, where the valley opens beneath the Siguniang peaks. Day 2 continues up toward Chazigou and the pass at around 4,600–4,700 metres before descending into Bipenggou. The full crossing requires a licensed guide and registration; do not plan it as a solo hike, and turn back if snow, fog or lightning makes the pass unsafe.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Buy real-name tickets for both valleys and keep the receipts; guide, registration and camping arrangements are separate. Buy or rent a 45–60 litre pack, trekking poles and waterproof gear in Chengdu or Siguniang Town. Autumn gives the clearest air and golden larches on the Bipenggou side; early morning is best for photographs of the Siguniang peaks, and a spare weather day is worth more than a tight exit plan.",
      },
    ],
    comments: [
      {
        text: "A 2bulu three-day track records about 36 km across the two valleys, including the high pass; the recorder’s route matches the standard guided Changchuanbi sequence.",
        author: "2bulu track recorder",
        source: "2bulu Changchuanbi track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=S9zXdAsi6anp6jqZQHqj9g%3D%3D",
      },
      {
        text: "Local operators repeatedly note that day hikes inside Changpinggou are open to independent visitors, but the full crossing requires a guide and registration.",
        author: "luzhe verification note",
        source: "Official Siguniang scenic-area rules",
        url: "https://www.sgns.cn/",
      },
    ],
  },
  {
    id: "bipenggou",
    name: "Bipenggou",
    regionSlug: "southwest",
    routeIds: [14],
    heroKey: "gallery/changchuanbi-1.jpg",
    galleryKeys: ["gallery/changchuanbi-1.jpg", "gallery/changchuanbi-2.jpg"],
    intro:
      "Bipenggou is a glacial valley of lakes, waterfalls and larch forest, and the finishing side of the Changchuanbi traverse.",
    sections: [
      {
        heading: "Eat, sleep and arrive",
        text: "Stay near Bipenggou or in Lixian county for a comfortable night before or after the traverse; local restaurants serve Tibetan and Sichuan dishes. Inside the valley, food options are limited, so carry lunch and water. If you are finishing Changchuanbi, arrange your driver to meet you at the Bipenggou gate rather than relying on a late public bus.",
      },
      {
        heading: "Move through the valley",
        text: "From Chengdu, Bipenggou is roughly three hours by road. Use the scenic bus from the visitor centre to the upper valley, then walk between the lakes and waterfalls at your own pace. The Changchuanbi route descends into Bipenggou from the high pass and finishes at the scenic transport point; day hikers can enjoy the boardwalks without a guide.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Buy the real-name scenic ticket and sightseeing bus; camping is not allowed on the standard visitor route. Autumn is the headline season for golden larches and clear reflections, while summer is greener and wetter. Bring a rain shell, warm layer and polarising filter, and keep a spare camera battery for the cold mornings.",
      },
    ],
    comments: [
      {
        text: "A Changchuanbi track recorder finishes on the Bipenggou side and notes that arranging a pickup at the gate is essential after the long descent.",
        author: "2bulu track recorder",
        source: "2bulu Changchuanbi track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=S9zXdAsi6anp6jqZQHqj9g%3D%3D",
      },
      {
        text: "A valley guide notes that the sightseeing bus and boardwalks make Bipenggou an easy day visit, but the full traverse still requires a guide and registration.",
        author: "luzhe verification note",
        source: "Official Siguniang scenic-area rules",
        url: "https://www.sgns.cn/",
      },
    ],
  },
  {
    id: "haba-snow-mountain",
    name: "Haba Snow Mountain",
    regionSlug: "southwest",
    routeIds: [15],
    heroKey: "haba-snow-mountain-hero.jpg",
    galleryKeys: ["gallery/haba-snow-mountain-1.jpg", "gallery/haba-snow-mountain-2.jpg"],
    intro:
      "Haba Snow Mountain is a guided 5,396-metre alpine climb from Haba Village, with a forest trek to base camp and a pre-dawn snow-and-rock summit push.",
    sections: [
      {
        heading: "Sleep, eat and acclimatise",
        text: "Spend a night in Shangri-La before moving to Haba Village, then sleep in a village guesthouse before the trek. Eat Tibetan and Naxi meals—yak meat, noodles, rice, potatoes and vegetables—and carry electrolyte tablets and easy calories for summit day. Base camp is a dormitory or tent arranged by your guide; keep a spare night for weather delays.",
      },
      {
        heading: "Move up the mountain",
        text: "Haba Village is two to three hours by car from Shangri-La or three to four hours from Lijiang. Day 1 walks through forest and pasture to base camp at around 4,100 metres. Day 2 starts around 03:00 for the snow-and-rock summit push, using fixed ropes where required, and returns to base camp; Day 3 descends to the village and drives out.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Register with the local mountaineering management through your licensed guide and pay the environmental fee; independent climbing is not permitted. Confirm what technical gear your guide provides—helmet, harness, ice axe and crampons—before renting elsewhere. Sunrise on the summit ridge is the goal, but the guide’s weather call comes first; keep spare batteries warm inside your jacket.",
      },
    ],
    comments: [
      {
        text: "A climbing guide stresses that Haba is an alpine objective with ice and wind, and that a local guide and proper equipment are required.",
        author: "8264 community",
        source: "8264 Haba Snow Mountain guide",
        url: "https://www.8264.com/youji/934963.html",
      },
      {
        text: "A 2bulu summit-return track records the village–base camp–summit–base camp sequence, matching the standard three-day guided plan.",
        author: "2bulu track recorder",
        source: "2bulu Haba summit-return track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=HF30SJoqUX3p%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
  {
    id: "wuyi-mountain",
    name: "Wuyi Mountain",
    regionSlug: "east",
    routeIds: [16],
    heroKey: "wuyi-mountain-hero.jpg",
    galleryKeys: ["gallery/wuyi-mountain-1.jpg", "gallery/wuyi-mountain-2.jpg"],
    intro:
      "Wuyi Mountain is a gentle mountain-and-tea landscape: red Danxia cliffs, forested river bends and stone trails above the Nine-Bend River.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Wuyishan city has the widest choice of hotels and Fujian restaurants, while the scenic-area entrance has quieter resorts and guesthouses. Try Wuyi rock tea, bamboo shoots, river fish, smoked goose and mushroom dishes; tea houses around the scenic area are part of the experience. Carry water and snacks for the trails, and save sit-down meals for the city or entrance area.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Wuyishan North or fly to Wuyishan Airport, then a taxi or bus to the visitor centre. Start early for Tianyou Peak, continue to Yixiantian and the Dahongpao tea grove, and use the shuttle to reach Shuilian Cave and Wuyi Palace. The Nine-Bend River bamboo raft is the best way to see the cliffs from the water and should be booked as a separate experience.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Buy a real-name one-, two- or three-day scenic ticket and carry your passport; the raft and other attractions cost extra. Buy Wuyi rock tea from a reputable shop and pack it carefully. Morning mist over the river is the classic photograph; stay off wet rocks, slow down for a tea tasting, and finish with a riverside walk.",
      },
    ],
    comments: [
      {
        text: "A Wuyi hiking report says Tianyou Peak is best at opening time and that the tea valleys feel much quieter once the main tour groups move to the river.",
        author: "8264 community",
        source: "8264 Wuyi Mountain hiking report",
        url: "https://www.8264.com/youji/5589116.html",
      },
      {
        text: "A travel guide notes that the bamboo raft is weather-dependent and sold separately from the scenic pass, so book the raft before fixing the rest of the day.",
        author: "Mafengwo community",
        source: "Mafengwo Wuyi Mountain guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/449515.html",
      },
    ],
  },
  {
    id: "laojun-mountain",
    name: "Laojun Mountain",
    regionSlug: "central",
    routeIds: [17],
    heroKey: "laojun-mountain-hero.jpg",
    galleryKeys: ["gallery/laojun-mountain-1.jpg", "gallery/laojun-mountain-2.jpg"],
    intro:
      "Laojun Mountain is a ridge of Taoist temples and golden roofs above Henan’s cloud sea, with a cable-assisted summit visit and a tougher full ridge route.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Luanchuan county town has the best hotels and restaurants; the scenic-area entrance is convenient for an early start or night climb. Try Henan country food—stewed noodles, mountain vegetables, tofu and steamed buns—and carry water, lunch and snacks for the full route. There is no need to camp for sunrise: stay near the gate, check the weather and start early in stable conditions.",
      },
      {
        heading: "Move through the landscape",
        text: "Take a high-speed train to Luoyang Longmen, then a bus or private car to Luanchuan and the scenic area; allow two to three hours. Cable cars and the sightseeing cart save the longest climbs. Most visitors walk the Golden Summit, Ten-Mile Painting Screen and South Heavenly Gate; the full reverse route covers about 24 km and 1,600 m of ascent, while the night climb from Lingguan Hall is roughly 16.5 km round trip.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Reserve the CNY 100 real-name ticket online one to seven days ahead; cable cars, cart and elevator cost extra and no guide is required. Buy traction devices in winter and carry a headlamp for the night route. Sunrise and the sea of clouds are best after a cold front; arrive early, be ready for crowds on clear weekends, and warm up with hot food back in Luanchuan.",
      },
    ],
    comments: [
      {
        text: "A night-climb report warns that the upper stairs are cold, windy and crowded, and recommends a headlamp, gloves and a windproof layer.",
        author: "8264 community",
        source: "8264 Laojun Mountain night-climb report",
        url: "https://www.8264.com/youji/5632674.html",
      },
      {
        text: "A 2bulu track recorder covers the full reverse route in about 24 km with 1,600 m of ascent; the shorter cable-car circuit is a different day entirely.",
        author: "2bulu track recorder",
        source: "2bulu Laojun Mountain track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=jbxxgDvA2Kvp%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
  {
    id: "sai-kung",
    name: "Sai Kung",
    regionSlug: "south",
    routeIds: [18],
    heroKey: "maclehose-trail-hero.jpg",
    galleryKeys: ["gallery/maclehose-trail-1.jpg", "gallery/maclehose-trail-2.jpg"],
    intro:
      "Sai Kung is Hong Kong’s outdoor playground: a peninsula of reservoir roads, white-sand bays and the first two sections of the MacLehose Trail.",
    sections: [
      {
        heading: "Sleep, eat and start in town",
        text: "Sai Kung town has the best seafood restaurants, supermarkets and hotels, and it is where you should buy water and trail food before heading out. On the trail, seasonal kiosks at Sai Wan and Ham Tin sell drinks and simple meals, but do not rely on them. Camp at the designated campsites at Sai Wan or Ham Tin; wild camping is not allowed, and campfires are prohibited.",
      },
      {
        heading: "Move from reservoir to coast",
        text: "Take bus 94 from Sai Kung to Pak Tam Chung, then walk Section 1 past the High Island Reservoir East Dam and the Long Ke coast to Sai Wan. In season, the 9A minibus or a taxi can take you straight to the East Dam for a shorter day. Section 2 climbs over Chui Tung Au to Ham Tin Wan and continues to Pak Tam Au, where bus 94 returns to Sai Kung.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "There is no ticket or permit for hiking. Bring cash for buses, kiosks and camping supplies, and carry 2–3 litres of water from Pak Tam Chung or Sai Kung. The full route is about 24 km; split it over two days to enjoy the beaches, sunset and a night under the stars. Swim only at beaches with lifeguards, check typhoon warnings, and take all rubbish out.",
      },
    ],
    comments: [
      {
        text: "A MacLehose guide recommends splitting Sections 1–2 over two days and camping at Sai Wan or Ham Tin rather than racing the full 24 km in heat.",
        author: "Mafengwo community",
        source: "Mafengwo MacLehose Trail guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/411118.html",
      },
      {
        text: "A 2bulu track covering the MacLehose corridor records a long coastal day with beaches and reservoir roads, matching the east-to-west sequence of Sections 1–3.",
        author: "2bulu track recorder",
        source: "2bulu MacLehose Trail track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=hV2m2sVlB8rV6jqZQHqj9g%3D%3D",
      },
    ],
  },
  {
    id: "sai-wan-ham-tin",
    name: "Sai Wan & Ham Tin",
    regionSlug: "south",
    routeIds: [18],
    heroKey: "gallery/maclehose-trail-1.jpg",
    galleryKeys: ["gallery/maclehose-trail-1.jpg", "gallery/maclehose-trail-2.jpg"],
    intro:
      "Sai Wan and Ham Tin are the two beach villages that turn MacLehose Sections 1–2 into a proper overnight hike rather than a long day walk.",
    sections: [
      {
        heading: "Eat, camp and sleep",
        text: "Both beaches have designated campsites with basic facilities. Seasonal kiosks sell drinks, simple meals and camping supplies, but opening hours vary; carry your own dinner, breakfast and at least two to three litres of water. Bring cash, a headlamp and a dry bag, and keep food sealed against insects and wild animals.",
      },
      {
        heading: "Walk in and walk out",
        text: "Walk in from Pak Tam Chung and the East Dam via Long Ke, reaching Sai Wan in the afternoon. The next morning climb over Chui Tung Au to Ham Tin Wan, then cross the hills to Pak Tam Au for bus 94 back to Sai Kung. If you only have one day, start at the East Dam and visit both beaches before exiting at Pak Tam Au.",
      },
      {
        heading: "Buy, swim and enjoy",
        text: "There is no permit for the trail, but camp only at designated sites and take all rubbish out. The best enjoyment is slow: an afternoon swim at a lifeguarded beach, sunset over the South China Sea and a quiet morning before the day hikers arrive. Check typhoon and rainstorm warnings before committing to the overnight.",
      },
    ],
    comments: [
      {
        text: "A two-day MacLehose guide recommends camping at Sai Wan or Ham Tin and carrying enough water for the night, because kiosk supplies are seasonal.",
        author: "Mafengwo community",
        source: "Mafengwo MacLehose Trail guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/411118.html",
      },
      {
        text: "A 2bulu track recorder notes the long beach-and-hill sequence between the East Dam and Pak Tam Au, useful for timing the two-day split.",
        author: "2bulu track recorder",
        source: "2bulu MacLehose Trail track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=hV2m2sVlB8rV6jqZQHqj9g%3D%3D",
      },
    ],
  },
  {
    id: "longji-rice-terraces",
    name: "Longji Rice Terraces",
    regionSlug: "south",
    routeIds: [19],
    heroKey: "longji-rice-terraces-hero.jpg",
    galleryKeys: ["gallery/longji-rice-terraces-1.jpg", "gallery/longji-rice-terraces-2.jpg"],
    intro:
      "Longji is a landscape of terraced hillsides and Zhuang and Yao villages, best seen slowly over a night so you catch both sunset and sunrise.",
    sections: [
      {
        heading: "Sleep, eat and settle into a village",
        text: "Stay in Ping’an for the easiest access, or Dazhai/Jinkeng for bigger terraces and more walking; ask for a room with a terrace view. Guesthouses serve bamboo-tube rice, cured pork, mountain vegetables and local rice wine. Small shops sell water and snacks, but menus shrink in quiet seasons, so carry cash for family-run restaurants and leave large luggage in Guilin or Yangshuo.",
      },
      {
        heading: "Move between the viewpoints",
        text: "Take a high-speed train to Guilin North or Guilin West, then a bus or private car to Longsheng and the scenic area; allow about two hours. Shuttles connect the ticket office with Ping’an and Dazhai, and the Jinkeng cable car saves the climb if you are short on time. In Ping’an walk the Seven Stars with the Moon and Nine Dragons and Five Tigers circuits; in Jinkeng head for West Hill Shaole, Thousand-Layer Terraces and Golden Buddha Peak.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Buy the scenic-area ticket and pay village shuttles separately; carry your passport for real-name ticketing. Spring water mirrors and autumn gold are the headline seasons, with sunrise and sunset the best photography times. Buy local tea, rice wine and crafts from village shops, avoid touts selling “antique” trinkets, and walk before the tour groups arrive.",
      },
    ],
    comments: [
      {
        text: "A 2bulu Longji report walks the village paths in October and recommends staying overnight for sunset and sunrise rather than visiting on a day trip.",
        author: "2bulu community",
        source: "2bulu Longji Rice Terraces report",
        url: "https://www.2bulu.com/community/gotohuatinfo.htm?id=76072048",
      },
      {
        text: "A 2bulu track through the Longji villages follows the terrace footpaths rather than the vehicle roads, a useful reminder that the scenic shuttles save time but skip the best walking.",
        author: "2bulu track recorder",
        source: "2bulu Longji village track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=7YojRAh8GS7p%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
  {
    id: "xingping",
    name: "Xingping",
    regionSlug: "south",
    routeIds: [20],
    heroKey: "yangshuo-hero.jpg",
    galleryKeys: ["gallery/yangshuo-1.jpg", "gallery/yangshuo-2.jpg"],
    intro:
      "Xingping is the quieter, older riverside town below the Li River’s best karst panorama, with the classic Yangdi–Xingping walk and Xianggong Hill nearby.",
    sections: [
      {
        heading: "Sleep, eat and settle in",
        text: "Xingping Old Town has small guesthouses that are quieter and more scenic than Yangshuo town. Eat beer fish, stuffed snails, bamboo rice and Guilin rice noodles in family-run restaurants away from the bus station. Carry water and snacks on walking days; village cafés along the river are good for a mid-walk break.",
      },
      {
        heading: "Walk the river and climb for sunset",
        text: "Walk a riverside section from Yangdi toward Xingping, following village paths near the Li River; use a taxi or raft to connect gaps, because there is no continuous riverside footpath. In the afternoon climb Xianggong Hill, a paid viewpoint, for the classic karst panorama, then wander Xingping Old Town. Start early to avoid the midday heat and tour groups.",
      },
      {
        heading: "Book, buy and enjoy",
        text: "Public paths are free; Li River cruises, bamboo rafts and Xianggong Hill are separate paid products, so buy from official offices rather than roadside touts. Rent a bicycle in Yangshuo or take a local taxi to the trailhead. Do not swim in the Li River; enjoy the karst scenery from the paths, rafts and village cafés, and keep valuables in a dry bag.",
      },
    ],
    comments: [
      {
        text: "A Yangshuo guide recommends Xingping over Yangshuo town for a quieter base and says Xianggong Hill is best in late afternoon light.",
        author: "Mafengwo community",
        source: "Mafengwo Yangshuo hiking and cycling guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/2626.html",
      },
      {
        text: "A 2bulu track along the Li River records a roughly 13.5 km Yangshuo riverside walk, showing how village roads and paths stitch the sections together.",
        author: "2bulu track recorder",
        source: "2bulu Yangshuo–Li River track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=80GTPtZCO3%2Fp%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
  {
    id: "yulong-river",
    name: "Yulong River",
    regionSlug: "south",
    routeIds: [20],
    heroKey: "gallery/yangshuo-1.jpg",
    galleryKeys: ["gallery/yangshuo-1.jpg", "gallery/yangshuo-2.jpg"],
    intro:
      "The Yulong River is Yangshuo’s gentler karst corridor: village lanes, old bridges, rice fields and bamboo rafts between limestone towers.",
    sections: [
      {
        heading: "Eat, stay and slow down",
        text: "Stay in a Yulong River village guesthouse if you want mornings without traffic, or in Yangshuo town for restaurants and nightlife. Village cafés serve coffee, noodles and simple meals; try beer fish and bamboo rice in town. Carry water and a rain shell, and leave large luggage at your hotel.",
      },
      {
        heading: "Cycle and walk between the bridges",
        text: "Cycle or walk along the Yulong River between Gongnong Bridge, Chaoyang Wharf, Jiuxian and Fuli Bridge. The river path is not continuous, so expect to connect sections by village roads and bridges. A bamboo raft is a good way to rest your legs if the river is running safely; rent a bicycle with a helmet in Yangshuo town.",
      },
      {
        heading: "Buy, pause and enjoy",
        text: "Public paths are free; bamboo rafts and paid attractions are separate. Buy drinks at village cafés rather than carrying everything from town, and keep cash for small stalls. Late afternoon is the best light on the karst towers; stop for a riverside drink, watch the rafts pass and return to Yangshuo before dark.",
      },
    ],
    comments: [
      {
        text: "A Yangshuo cycling guide says the Yulong River is best explored by bike with short walking detours, because the riverside path breaks at fields and bridges.",
        author: "Mafengwo community",
        source: "Mafengwo Yangshuo hiking and cycling guide",
        url: "https://www.mafengwo.cn/gonglve/ziyouxing/2626.html",
      },
      {
        text: "A 2bulu Yulong River track records about 14 km of village roads and riverside paths, a useful template for a relaxed day ride.",
        author: "2bulu track recorder",
        source: "2bulu Yulong River track",
        url: "https://www.2bulu.com/track/track_detail.htm?trackId=z9EMQWTPiTnp%2FR2KBg5Tzw%3D%3D",
      },
    ],
  },
];
