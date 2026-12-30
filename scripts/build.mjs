import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { GALLERIES } from "../src/gallery.mjs";
import { REGIONS, DESTINATIONS } from "../src/destinations.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://www.luzhe.com").replace(/\/+$/, "");
const BASE_PATH = (process.env.BASE_PATH ?? "/").replace(/\/+$/, "");
const IMAGE_BASE = (process.env.IMAGE_BASE || "https://img.luzhe.com").replace(/\/+$/, "");
const IMAGE_VERSION = "20261229";
const VERIFIED = "December 30, 2026";

marked.setOptions({ gfm: true, breaks: false });

const HOME_PALETTE = {
  sky: ["#111c1d", "#55614e"],
  sun: "#d8a85d",
  mountains: ["#344238", "#243129", "#17211b"],
  foreground: "#0b110d",
};

const ROUTES = [
  {
    num: 1,
    id: "zhangjiajie",
    url: "/hiking-in-china/zhangjiajie/national-forest-park/",
    h1: "Zhangjiajie National Forest Park Hiking Guide",
    cardTitle: "Zhangjiajie National Forest Park",
    title: "Zhangjiajie National Forest Park Hiking Route: 2-Day Guide",
    meta: "Plan a 2-day Zhangjiajie National Forest Park hike: route options, tickets, passport booking, gates, transport, best season and safety.",
    region: "Hunan",
    macro: "Central",
    area: "Zhangjiajie",
    days: "1–2 days",
    distance: "8–20 km",
    difficulty: "2/5",
    best: "Apr–Jun · Sep–Nov",
    tagline: 'Sandstone pillars, forest trails and the "Avatar mountains" — without wasting a day on shuttles.',
    badge: "Official sources checked",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#102321", "#5c6b54"],
      sun: "#dfb267",
      mountains: ["#3c4e40", "#27392e", "#16241c"],
      foreground: "#0a110d",
    },
  },
  {
    num: 2,
    id: "jinshanling-simatai",
    url: "/hiking-in-china/great-wall/jinshanling-simatai/",
    h1: "Jinshanling to Simatai Great Wall Hike",
    cardTitle: "Jinshanling–Simatai Great Wall",
    title: "Jinshanling to Simatai Great Wall Hike: Complete Guide",
    meta: "How to hike Jinshanling to Simatai: tickets, booking, transport from Beijing, route options, best season and legal access rules.",
    region: "Beijing / Hebei",
    macro: "North",
    area: "Great Wall",
    days: "1 day",
    distance: "8–12 km core",
    difficulty: "2–3/5",
    best: "Apr–May · Sep–Oct",
    tagline: "The most cinematic legal Great Wall day hike from Beijing — steep watchtowers, open ridges and no tour-bus crowds.",
    badge: "Official sections only",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#1a1f27", "#7b725f"],
      sun: "#e1b36c",
      mountains: ["#4f514b", "#363a36", "#222622"],
      foreground: "#10120f",
    },
  },
  {
    num: 3,
    id: "huangshan",
    url: "/hiking-in-china/huangshan/hiking-route/",
    h1: "Huangshan (Yellow Mountain) Hiking Guide",
    cardTitle: "Huangshan (Yellow Mountain)",
    title: "Huangshan Hiking Guide: Routes, Sunrise & 2-Day Plan",
    meta: "Plan a Huangshan (Yellow Mountain) hike with route options, sunrise timing, ticket rules, cable cars, best season and safety advice.",
    region: "Anhui",
    macro: "East",
    area: "Huangshan",
    days: "1–2 days",
    distance: "10–20 km",
    difficulty: "3/5",
    best: "Apr–May · Sep–Nov",
    tagline: "Granite spires, stone stairways and a sunrise above the cloud sea — if you plan the gates and cableways correctly.",
    badge: "Tiandu Peak · separate booking",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#152226", "#6d7c78"],
      sun: "#e6c18b",
      mountains: ["#465650", "#2e3f3b", "#182825"],
      foreground: "#0c1513",
    },
  },
  {
    num: 4,
    id: "tiger-leaping-gorge",
    url: "/hiking-in-china/yunnan/tiger-leaping-gorge/",
    h1: "Tiger Leaping Gorge High Trail: 2-Day Trek Itinerary",
    cardTitle: "Tiger Leaping Gorge High Trail",
    title: "Tiger Leaping Gorge Trek Itinerary: 2-Day High Trail Guide",
    meta: "A practical 2-day Tiger Leaping Gorge High Trail itinerary with stages, guesthouses, tickets, transport, best season and safety advice.",
    region: "Yunnan",
    macro: "Southwest",
    area: "Tiger Leaping Gorge",
    days: "2–3 days",
    distance: "20–24 km",
    difficulty: "3/5",
    best: "Oct–May",
    tagline: "China's most accessible world-class gorge trek: two days, guesthouses and no guide required.",
    badge: "No guide required",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#1e2320", "#8b7f67"],
      sun: "#dfaf60",
      mountains: ["#5a5849", "#403f34", "#282820"],
      foreground: "#12130f",
    },
  },
  {
    num: 5,
    id: "tianmen-mountain",
    url: "/hiking-in-china/zhangjiajie/tianmen-mountain/",
    h1: "Tianmen Mountain Hiking & Cable Car Guide",
    cardTitle: "Tianmen Mountain",
    title: "Tianmen Mountain Hiking Route & Cable Car Guide (2026)",
    meta: "Plan Tianmen Mountain with current A/B/C route updates, ticket and cable car rules, walking routes, best season and weather closures.",
    region: "Hunan",
    macro: "Central",
    area: "Zhangjiajie",
    days: "4–6 hours",
    distance: "5–10 km",
    difficulty: "2/5",
    best: "Apr–Oct",
    tagline: "Cliff walkways, glass skywalks and the Tianmen Cave stairway — plus the route change every visitor must check first.",
    badge: "Route C only · check official status",
    alert: true,
    alertText:
      "Current access update: Tianmen Mountain is operating Route C only while the main cableway is upgraded. Routes A and B remain suspended, and the reopening date has not been announced. Confirm the current route and ticket type on the official ticketing page before travelling.",
    palette: {
      sky: ["#151b24", "#6f777d"],
      sun: "#e2b36c",
      mountains: ["#4a5258", "#30383e", "#1a2025"],
      foreground: "#0c1014",
    },
  },
  {
    num: 6,
    id: "mount-tai",
    url: "/hiking-in-china/shandong/mount-tai/",
    h1: "Mount Tai (Taishan) Sunrise Hike Guide",
    cardTitle: "Mount Tai (Taishan)",
    title: "Mount Tai Sunrise Hike: Routes, Tickets & Night Climb Guide",
    meta: "How to hike Mount Tai (Taishan) for sunrise: routes, ticket booking, cable car options, timing, best season and passport rules.",
    region: "Shandong",
    macro: "East",
    area: "Tai'an",
    days: "1 day / overnight",
    distance: "8–12 km",
    difficulty: "2–3/5",
    best: "Apr–May · Sep–Oct",
    tagline: "A sacred mountain, thousands of stone steps and a sunrise worth losing sleep for.",
    badge: "24-hour hiking route",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#1a1d28", "#8b7b72"],
      sun: "#e8b362",
      mountains: ["#5a5559", "#3e3b40", "#252429"],
      foreground: "#111114",
    },
  },
  {
    num: 7,
    id: "mount-hua",
    url: "/hiking-in-china/shaanxi/mount-hua/",
    h1: "Mount Hua (Huashan) Hiking Guide",
    cardTitle: "Mount Hua (Huashan)",
    title: "Mount Hua Hiking Guide: Routes, Tickets & Plank Walk",
    meta: "Plan a Mount Hua (Huashan) hike: foot routes, cable cars, ticket booking, night climb, plank walk rules, best season and safety.",
    region: "Shaanxi",
    macro: "Northwest",
    area: "Huayin",
    days: "1 day / overnight",
    distance: "8–12 km",
    difficulty: "3–4/5",
    best: "Apr–May · Sep–Oct",
    tagline: "Steep granite, chain-lined stairways and China's most famous cliffside plank walk.",
    badge: "Plank walk · weather dependent",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#1e1c1b", "#877465"],
      sun: "#dca258",
      mountains: ["#62544c", "#443a35", "#29221f"],
      foreground: "#13100e",
    },
  },
  {
    num: 8,
    id: "yading",
    url: "/hiking-in-china/sichuan/yading/",
    h1: "Yading Nature Reserve Hiking Guide",
    cardTitle: "Yading Nature Reserve",
    title: "Yading Hiking Guide: Milk Lake, Five Color Lake & Tickets",
    meta: "Plan a Yading Nature Reserve hike to Milk Lake and Five Color Lake: routes, tickets, altitude, winter closures, transport and best season.",
    region: "Sichuan",
    macro: "Southwest",
    area: "Daocheng",
    days: "2 days",
    distance: "10–18 km",
    difficulty: "3–4/5",
    best: "Sep–Oct · Apr–May",
    tagline: "Three sacred snow peaks and two turquoise lakes at 4,700 metres — where altitude, not distance, sets the pace.",
    badge: "Long route closed in winter",
    alert: true,
    alertText:
      "Winter notice: the Milk Lake–Five Color Lake long route closes for snow and ice safety. Reopening depends on weather and trail conditions; check the scenic area notice before travelling.",
    palette: {
      sky: ["#10203a", "#6f8fa8"],
      sun: "#efc879",
      mountains: ["#47627a", "#2c455e", "#162b40"],
      foreground: "#0a1622",
    },
  },
  {
    num: 9,
    id: "mount-emei",
    url: "/hiking-in-china/sichuan/mount-emei/",
    h1: "Mount Emei (Emeishan) Hiking Guide",
    cardTitle: "Mount Emei (Emeishan)",
    title: "Mount Emei Hiking Guide: Routes, Tickets & Golden Summit",
    meta: "Plan a Mount Emei hike with route options, cable car logistics, tickets, best season, monkey safety and Golden Summit tips.",
    region: "Sichuan",
    macro: "Southwest",
    area: "Emeishan",
    days: "1–2 days",
    distance: "15–30 km",
    difficulty: "3/5",
    best: "Apr–Jun · Sep–Oct",
    tagline: "Temple trails, cloud forest, mischievous monkeys and the Golden Summit above Sichuan.",
    badge: "2-day ticket validity",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#14231f", "#6e8874"],
      sun: "#e7c078",
      mountains: ["#46604e", "#2f493b", "#1a3025"],
      foreground: "#0b1811",
    },
  },
  {
    num: 10,
    id: "wugong-mountain",
    url: "/hiking-in-china/jiangxi/wugong-mountain/",
    h1: "Wugong Mountain Trail: 2-Day Hiking & Camping Guide",
    cardTitle: "Wugong Mountain",
    title: "Wugong Mountain Trail Guide: 2-Day Hike & Camping Plan",
    meta: "Plan a 2-day Wugong Mountain hike: route, designated camping, tickets, cable cars, best season, crowds and weather safety.",
    region: "Jiangxi",
    macro: "Central",
    area: "Pingxiang",
    days: "2 days",
    distance: "15–25 km",
    difficulty: "3/5",
    best: "May–Jun · Sep–Oct",
    tagline: "A rolling grass ridge, designated ridge camping and sunrise above the clouds.",
    badge: "Designated camping only",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#132119", "#7a8f63"],
      sun: "#e8c16a",
      mountains: ["#57704d", "#3b553a", "#223824"],
      foreground: "#0d180e",
    },
  },
  {
    num: 11,
    id: "yubeng",
    url: "/hiking-in-china/yunnan/yubeng/",
    h1: "Yubeng Trek Itinerary: Hiking the Meili Snow Mountain Inner Kora",
    cardTitle: "Yubeng & Meili Inner Kora",
    title: "Yubeng Trek Itinerary: 5-Day Meili Snow Mountain Guide",
    meta: "A detailed Yubeng trek itinerary with stages, transport, tickets, guesthouses, altitude, best season and weather closures.",
    region: "Yunnan",
    macro: "Southwest",
    area: "Deqin",
    days: "4–5 days",
    distance: "40–55 km",
    difficulty: "4/5",
    best: "Oct–Nov · Apr–May",
    tagline: "Tibetan villages, prayer flags and ice-blue lakes beneath Meili Snow Mountain.",
    badge: "Weather-dependent access",
    alert: true,
    alertText:
      "Weather notice: heavy snow, ice, or road freezing can suspend ticket sales and close trails in Yubeng. Check Deqin County notices before travelling and keep a spare day in your itinerary.",
    palette: {
      sky: ["#111c2b", "#70839b"],
      sun: "#e9b971",
      mountains: ["#526175", "#364659", "#1c2a3c"],
      foreground: "#0b121c",
    },
  },
  {
    num: 12,
    id: "changbai-mountain",
    url: "/hiking-in-china/jilin/changbai-mountain/",
    h1: "Changbai Mountain Hiking Guide: North vs West Slope",
    cardTitle: "Changbai Mountain",
    title: "Changbai Mountain Hiking Guide: North vs West Slope",
    meta: "Plan a Changbai Mountain hike to Heaven Lake: North and West Slope routes, tickets, reservations, best season, weather closures and transport.",
    region: "Jilin",
    macro: "Northeast",
    area: "Changbai",
    days: "1–2 days",
    distance: "6–15 km",
    difficulty: "2/5",
    best: "Jun–Sep",
    tagline: "A volcanic crater lake, alpine gardens and weather that can change the whole plan in an hour.",
    badge: "Heaven Lake · weather dependent",
    alert: false,
    alertText: "",
    palette: {
      sky: ["#16202b", "#8a99aa"],
      sun: "#edc686",
      mountains: ["#5c6c7b", "#3d4e5e", "#223343"],
      foreground: "#0d1721",
    },
  },
  {
    num: 13,
    id: "siguniang-dafeng",
    url: "/hiking-in-china/sichuan/siguniang-dafeng/",
    h1: "Mount Siguniang DaFeng Hike: Your First 5,000-Metre Peak",
    cardTitle: "Mount Siguniang DaFeng",
    title: "Mount Siguniang DaFeng Hike: 5,025 m Beginner Peak Guide",
    meta: "Plan a guided Mount Siguniang DaFeng climb: 3-day itinerary, permits, guide rules, altitude, gear, best season and transport from Chengdu.",
    region: "Sichuan",
    macro: "Southwest",
    area: "Siguniang Mountain",
    days: "3 days",
    distance: "15–20 km",
    difficulty: "4/5",
    best: "Jun–Oct",
    tagline: "A guided first 5,000-metre snow peak beneath the Siguniang range.",
    badge: "Guided summit · registration required",
    alert: true,
    alertText:
      "Mountaineering registration and a licensed guide are required for DaFeng. Independent summit attempts are not permitted.",
  },
  {
    num: 14,
    id: "changchuanbi",
    url: "/hiking-in-china/sichuan/changchuanbi/",
    h1: "Changpinggou–Bipenggou Traverse: The Classic Changchuanbi Trek",
    cardTitle: "Changpinggou–Bipenggou Traverse",
    title: "Changpinggou to Bipenggou Trek: 3-Day Changchuanbi Guide",
    meta: "Plan the Changpinggou–Bipenggou traverse with a 3-day itinerary, guide and registration rules, permits, altitude, best season and gear.",
    region: "Sichuan",
    macro: "Southwest",
    area: "Siguniang–Bipenggou",
    days: "3 days",
    distance: "35–45 km",
    difficulty: "4/5",
    best: "Jun–Oct",
    tagline: "Three days, two valleys and one high pass in the Siguniang mountains.",
    badge: "Licensed guide and registration required",
    alert: true,
    alertText:
      "The full Changpinggou–Bipenggou traverse requires a licensed guide and registration. Day hikes inside either valley do not.",
  },
  {
    num: 15,
    id: "haba-snow-mountain",
    url: "/hiking-in-china/yunnan/haba-snow-mountain/",
    h1: "Haba Snow Mountain Trek: Climbing Yunnan’s 5,396-Metre Peak",
    cardTitle: "Haba Snow Mountain",
    title: "Haba Snow Mountain Trek: 5,396 m Summit Guide",
    meta: "Plan a guided Haba Snow Mountain climb: 3-day itinerary, registration, guide, altitude, weather window, gear and transport from Shangri-La.",
    region: "Yunnan",
    macro: "Southwest",
    area: "Haba Village",
    days: "3 days",
    distance: "12–18 km",
    difficulty: "4–5/5",
    best: "Apr–Jun · Sep–Nov",
    tagline: "A guided alpine climb from Haba Village to a 5,396-metre summit.",
    badge: "Guided alpine climb · no solo attempts",
    alert: true,
    alertText:
      "Haba is a guided alpine climb. Local registration and a licensed guide are required; do not plan a solo summit attempt.",
  },
  {
    num: 16,
    id: "wuyi-mountain",
    url: "/hiking-in-china/fujian/wuyi-mountain/",
    h1: "Wuyi Mountain Hiking Guide: Peaks, Tea and Danxia Trails",
    cardTitle: "Wuyi Mountain",
    title: "Wuyi Mountain Hiking Guide: Trails, Tickets & Tea Culture",
    meta: "Plan a Wuyi Mountain hike with classic routes, tickets, bamboo raft, best season, transport and tea-country tips.",
    region: "Fujian",
    macro: "East",
    area: "Wuyishan",
    days: "1–2 days",
    distance: "8–15 km",
    difficulty: "2/5",
    best: "Mar–May · Sep–Nov",
    tagline: "Red Danxia cliffs, tea terraces and river bends in one relaxed mountain day.",
    badge: "No guide required",
    alert: false,
    alertText: "",
  },
  {
    num: 17,
    id: "laojun-mountain",
    url: "/hiking-in-china/henan/laojun-mountain/",
    h1: "Laojun Mountain Hiking Guide: Golden Summit and Cloud Sea",
    cardTitle: "Laojun Mountain (Henan)",
    title: "Laojun Mountain Hiking Guide: Golden Summit & Trails",
    meta: "Plan a Laojun Mountain hike in Henan: routes, cable cars, tickets, reservation, winter closures, best season and photography.",
    region: "Henan",
    macro: "Central",
    area: "Luanchuan",
    days: "1 day / overnight",
    distance: "8–12 km",
    difficulty: "3/5",
    best: "Apr–Jun · Sep–Nov",
    tagline: "Golden temples, winter rime and a ridge above the sea of clouds.",
    badge: "Real-name ticket · cable cars extra",
    alert: false,
    alertText: "",
  },
  {
    num: 18,
    id: "maclehose-trail",
    url: "/hiking-in-china/hong-kong/maclehose-trail/",
    h1: "MacLehose Trail Sections 1–2: Hong Kong’s Classic Coastal Hike",
    cardTitle: "MacLehose Trail Sections 1–2",
    title: "MacLehose Trail Sections 1–2: Hong Kong Coastal Hike",
    meta: "Plan MacLehose Trail Sections 1–2 with route stages, transport, camping rules, water, weather and the best season in Hong Kong.",
    region: "Hong Kong",
    macro: "South",
    area: "Sai Kung",
    days: "1–2 days",
    distance: "About 24 km",
    difficulty: "2–3/5",
    best: "Oct–Mar",
    tagline: "Reservoir roads, white-sand bays and the Long Ke coast, with English signage and easy transport.",
    badge: "No permit · designated campsites only",
    alert: false,
    alertText: "",
  },
  {
    num: 19,
    id: "longji-rice-terraces",
    url: "/hiking-in-china/guangxi/longji-rice-terraces/",
    h1: "Longji Rice Terraces Hiking Guide: Villages, Trails and Views",
    cardTitle: "Longji Rice Terraces",
    title: "Longji Rice Terraces Hiking Guide: Best Views & Season",
    meta: "Plan a Longji Rice Terraces hike: route options, tickets, transport, best season, village stays and photography tips.",
    region: "Guangxi",
    macro: "South",
    area: "Longsheng",
    days: "1–2 days",
    distance: "8–15 km",
    difficulty: "2/5",
    best: "Apr–Jun · Sep–Oct",
    tagline: "Water mirrors in spring, golden staircases in autumn and village trails between them.",
    badge: "No guide required",
    alert: false,
    alertText: "",
  },
  {
    num: 20,
    id: "yangshuo",
    url: "/hiking-in-china/guangxi/yangshuo/",
    h1: "Yangshuo Hiking Trails: Walking the Li River Karst Country",
    cardTitle: "Yangshuo & Li River Karst Trails",
    title: "Yangshuo Hiking Trails: Li River & Karst Country Guide",
    meta: "Plan the best Yangshuo hiking trails along the Li River and Yulong River, with routes, transport, cycling, seasons and safety tips.",
    region: "Guangxi",
    macro: "South",
    area: "Yangshuo",
    days: "2–3 days",
    distance: "10–30 km",
    difficulty: "1–2/5",
    best: "Apr–Nov",
    tagline: "China’s easiest karst hiking base, best explored on foot, by bike and by bamboo raft.",
    badge: "Public trails · no permit",
    alert: false,
    alertText: "",
  },
];

const HOME_PHOTO = {
  key: "home-hero.jpg",
  author: "Robynne O",
  source: "Unsplash",
  page: "https://unsplash.com/photos/sandstone-pillars-in-zhangjiajie-national-park-CRvaC071ZXo",
  license: "Unsplash License",
};

const ROUTE_PHOTOS = {
  zhangjiajie: {
    key: "zhangjiajie-hero.jpg",
    author: "YHBae",
    source: "Pixabay",
    page: "https://pixabay.com/photos/zhangjiajie-landscape-travel-4356771/",
    license: "Pixabay Content License",
  },
  "jinshanling-simatai": {
    key: "jinshanling-simatai-hero.jpg",
    author: "Vined",
    source: "Pixabay",
    page: "https://pixabay.com/photos/jinshanling-great-wall-beijing-1714198/",
    license: "Pixabay Content License",
  },
  huangshan: {
    key: "huangshan-hero.jpg",
    author: "MIGUEL BAIXAULI",
    source: "Unsplash",
    page: "https://unsplash.com/photos/black-and-white-mountains-under-white-clouds-during-daytime-z8mmW-01Ats",
    license: "Unsplash License",
  },
  "tiger-leaping-gorge": {
    key: "tiger-leaping-gorge-hero.jpg",
    author: "213852",
    source: "Pixabay",
    page: "https://pixabay.com/photos/china-tiger-leaping-gorge-mountains-317460/",
    license: "Pixabay Content License",
  },
  "tianmen-mountain": {
    key: "tianmen-mountain-hero.jpg",
    author: "Sergio Kian",
    source: "Unsplash",
    page: "https://unsplash.com/photos/a-traditional-chinese-temple-on-a-rocky-cliff-kVw8D5kcetA",
    license: "Unsplash License",
  },
  "mount-tai": {
    key: "mount-tai-hero.jpg",
    author: "Renxtong",
    source: "Pixabay",
    page: "https://pixabay.com/photos/the-scenery-tarzan-shandong-1736675/",
    license: "Pixabay Content License",
  },
  "mount-hua": {
    key: "mount-hua-hero.jpg",
    author: "LabMike",
    source: "Pixabay",
    page: "https://pixabay.com/photos/hua-shan-chess-pavilion-china-4366980/",
    license: "Pixabay Content License",
  },
  yading: {
    key: "yading-hero.jpg",
    author: "lovetrips",
    source: "Pixabay",
    page: "https://pixabay.com/photos/nature-travel-exploration-outdoors-7400022/",
    license: "Pixabay Content License",
  },
  "mount-emei": {
    key: "mount-emei-hero.jpg",
    author: "April123_",
    source: "Pixabay",
    page: "https://pixabay.com/photos/tourist-attractions-mount-emei-2527996/",
    license: "Pixabay Content License",
  },
  "wugong-mountain": {
    key: "wugong-mountain-hero.jpg",
    author: "eldridge",
    source: "Pixabay",
    page: "https://pixabay.com/photos/wugong-mountain-clouds-wind-around-852346/",
    license: "Pixabay Content License",
  },
  yubeng: {
    key: "yubeng-hero.jpg",
    author: "sfkjrgk",
    source: "Pixabay",
    page: "https://pixabay.com/photos/mountain-snow-sunrise-yunnan-8047293/",
    license: "Pixabay Content License",
  },
  "changbai-mountain": {
    key: "changbai-mountain-hero.jpg",
    author: "treellercoaster",
    source: "Pixabay",
    page: "https://pixabay.com/photos/changbai-mountain-heaven-lake-4929762/",
    license: "Pixabay Content License",
  },
  "siguniang-dafeng": {
    key: "siguniang-dafeng-hero.jpg",
    author: "lin2015",
    source: "Pixabay",
    page: "https://pixabay.com/photos/siguniang-mountain-yaomeifeng-8568913/",
    license: "Pixabay Content License",
  },
  changchuanbi: {
    key: "changchuanbi-hero.jpg",
    author: "dragonshawn",
    source: "Pixabay",
    page: "https://pixabay.com/photos/the-scenery-bipenggou-snow-mountain-1718425/",
    license: "Pixabay Content License",
  },
  "haba-snow-mountain": {
    key: "haba-snow-mountain-hero.jpg",
    author: "Zhangmoon618",
    source: "Wikimedia Commons",
    page: "https://commons.wikimedia.org/wiki/File:Haba_Mountain.JPG",
    license: "Public domain",
  },
  "wuyi-mountain": {
    key: "wuyi-mountain-hero.jpg",
    author: "Masdggg",
    source: "Wikimedia Commons",
    page: "https://commons.wikimedia.org/wiki/File:190801_%E5%A4%A9%E6%B8%B8%E5%B3%B0%E6%99%AF%E5%8C%BA_%EF%BC%882%EF%BC%89.jpg",
    license: "CC BY-SA 4.0",
  },
  "laojun-mountain": {
    key: "laojun-mountain-hero.jpg",
    author: "祝鱼贵",
    source: "Wikimedia Commons",
    page: "https://commons.wikimedia.org/wiki/File:20260819_Laojun_Mountain_Golden_Summit_Taoist_Temples_08.jpg",
    license: "CC BY-SA 4.0",
  },
  "maclehose-trail": {
    key: "maclehose-trail-hero.jpg",
    author: "Clars Puk",
    source: "Unsplash",
    page: "https://unsplash.com/photos/a-beach-and-mountains-RLzwwA4EfxA",
    license: "Unsplash License",
  },
  "longji-rice-terraces": {
    key: "longji-rice-terraces-hero.jpg",
    author: "mercierzeng",
    source: "Pixabay",
    page: "https://pixabay.com/photos/longji-rice-terraces-guilin-china-7175048/",
    license: "Pixabay Content License",
  },
  yangshuo: {
    key: "yangshuo-hero.jpg",
    author: "Willian Justen de Vasconcellos",
    source: "Unsplash",
    page: "https://unsplash.com/photos/karst-mountains-and-river-near-a-village-at-sunrise-vG6-pbX7024",
    license: "Unsplash License",
  },
};

const ROUTE_ARCH = {
  zhangjiajie: {
    regionSlug: "central",
    destinationId: "zhangjiajie",
    destinationIds: ["zhangjiajie"],
    url: "/hiking-in-china/central/zhangjiajie/national-forest-park/",
  },
  "jinshanling-simatai": {
    regionSlug: "north",
    destinationId: "jinshanling-simatai",
    destinationIds: ["jinshanling-simatai"],
    url: "/hiking-in-china/north/jinshanling-simatai/great-wall-hike/",
  },
  huangshan: {
    regionSlug: "east",
    destinationId: "huangshan",
    destinationIds: ["huangshan"],
    url: "/hiking-in-china/east/huangshan/south-to-summit/",
  },
  "tiger-leaping-gorge": {
    regionSlug: "southwest",
    destinationId: "tiger-leaping-gorge",
    destinationIds: ["tiger-leaping-gorge", "halfway-village"],
    url: "/hiking-in-china/southwest/tiger-leaping-gorge/high-trail/",
  },
  "tianmen-mountain": {
    regionSlug: "central",
    destinationId: "zhangjiajie",
    destinationIds: ["zhangjiajie"],
    url: "/hiking-in-china/central/zhangjiajie/tianmen-mountain/",
  },
  "mount-tai": {
    regionSlug: "east",
    destinationId: "mount-tai",
    destinationIds: ["mount-tai"],
    url: "/hiking-in-china/east/mount-tai/sunrise-hike/",
  },
  "mount-hua": {
    regionSlug: "northwest",
    destinationId: "mount-hua",
    destinationIds: ["mount-hua"],
    url: "/hiking-in-china/northwest/mount-hua/summit-loop/",
  },
  yading: {
    regionSlug: "southwest",
    destinationId: "yading",
    destinationIds: ["yading"],
    url: "/hiking-in-china/southwest/yading/milk-lake/",
  },
  "mount-emei": {
    regionSlug: "southwest",
    destinationId: "mount-emei",
    destinationIds: ["mount-emei"],
    url: "/hiking-in-china/southwest/mount-emei/golden-summit/",
  },
  "wugong-mountain": {
    regionSlug: "central",
    destinationId: "wugong-mountain",
    destinationIds: ["wugong-mountain", "longshan-village"],
    url: "/hiking-in-china/central/wugong-mountain/ridge-traverse/",
  },
  yubeng: {
    regionSlug: "southwest",
    destinationId: "yubeng-village",
    destinationIds: ["yubeng-village", "deqin-feilai-temple"],
    url: "/hiking-in-china/southwest/yubeng-village/inner-kora/",
  },
  "changbai-mountain": {
    regionSlug: "northeast",
    destinationId: "changbai-mountain",
    destinationIds: ["changbai-mountain"],
    url: "/hiking-in-china/northeast/changbai-mountain/north-west-slopes/",
  },
  "siguniang-dafeng": {
    regionSlug: "southwest",
    destinationId: "siguniang",
    destinationIds: ["siguniang"],
    url: "/hiking-in-china/southwest/siguniang/dafeng-climb/",
  },
  changchuanbi: {
    regionSlug: "southwest",
    destinationId: "changpinggou",
    destinationIds: ["changpinggou", "bipenggou"],
    url: "/hiking-in-china/southwest/changpinggou/changchuanbi-traverse/",
  },
  "haba-snow-mountain": {
    regionSlug: "southwest",
    destinationId: "haba-snow-mountain",
    destinationIds: ["haba-snow-mountain"],
    url: "/hiking-in-china/southwest/haba-snow-mountain/summit-climb/",
  },
  "wuyi-mountain": {
    regionSlug: "east",
    destinationId: "wuyi-mountain",
    destinationIds: ["wuyi-mountain"],
    url: "/hiking-in-china/east/wuyi-mountain/tianyou-peak/",
  },
  "laojun-mountain": {
    regionSlug: "central",
    destinationId: "laojun-mountain",
    destinationIds: ["laojun-mountain"],
    url: "/hiking-in-china/central/laojun-mountain/golden-summit/",
  },
  "maclehose-trail": {
    regionSlug: "south",
    destinationId: "sai-kung",
    destinationIds: ["sai-kung", "sai-wan-ham-tin"],
    url: "/hiking-in-china/south/sai-kung/maclehose-1-2/",
  },
  "longji-rice-terraces": {
    regionSlug: "south",
    destinationId: "longji-rice-terraces",
    destinationIds: ["longji-rice-terraces"],
    url: "/hiking-in-china/south/longji-rice-terraces/pingan-jinkeng/",
  },
  yangshuo: {
    regionSlug: "south",
    destinationId: "xingping",
    destinationIds: ["xingping", "yulong-river"],
    url: "/hiking-in-china/south/xingping/yangshuo-li-river/",
  },
};

const ORIGINAL_ROUTE_URLS = {
  zhangjiajie: "/hiking-in-china/zhangjiajie/national-forest-park/",
  "jinshanling-simatai": "/hiking-in-china/great-wall/jinshanling-simatai/",
  huangshan: "/hiking-in-china/huangshan/hiking-route/",
  "tiger-leaping-gorge": "/hiking-in-china/yunnan/tiger-leaping-gorge/",
  "tianmen-mountain": "/hiking-in-china/zhangjiajie/tianmen-mountain/",
  "mount-tai": "/hiking-in-china/shandong/mount-tai/",
  "mount-hua": "/hiking-in-china/shaanxi/mount-hua/",
  yading: "/hiking-in-china/sichuan/yading/",
  "mount-emei": "/hiking-in-china/sichuan/mount-emei/",
  "wugong-mountain": "/hiking-in-china/jiangxi/wugong-mountain/",
  yubeng: "/hiking-in-china/yunnan/yubeng/",
  "changbai-mountain": "/hiking-in-china/jilin/changbai-mountain/",
  "siguniang-dafeng": "/hiking-in-china/sichuan/siguniang-dafeng/",
  changchuanbi: "/hiking-in-china/sichuan/changchuanbi/",
  "haba-snow-mountain": "/hiking-in-china/yunnan/haba-snow-mountain/",
  "wuyi-mountain": "/hiking-in-china/fujian/wuyi-mountain/",
  "laojun-mountain": "/hiking-in-china/henan/laojun-mountain/",
  "maclehose-trail": "/hiking-in-china/hong-kong/maclehose-trail/",
  "longji-rice-terraces": "/hiking-in-china/guangxi/longji-rice-terraces/",
  yangshuo: "/hiking-in-china/guangxi/yangshuo/",
};

const NEW_ROUTE_URLS = {
  zhangjiajie: "/hiking-in-china/central/zhangjiajie-national-forest-park/",
  "jinshanling-simatai": "/hiking-in-china/north/jinshanling-simatai-great-wall/",
  huangshan: "/hiking-in-china/east/huangshan-south-to-summit/",
  "tiger-leaping-gorge": "/hiking-in-china/southwest/tiger-leaping-gorge-high-trail/",
  "tianmen-mountain": "/hiking-in-china/central/tianmen-mountain-cable-car/",
  "mount-tai": "/hiking-in-china/east/mount-tai-sunrise-hike/",
  "mount-hua": "/hiking-in-china/northwest/mount-hua-summit-loop/",
  yading: "/hiking-in-china/southwest/yading-milk-lake-five-color-lake/",
  "mount-emei": "/hiking-in-china/southwest/mount-emei-golden-summit/",
  "wugong-mountain": "/hiking-in-china/central/wugong-ridge-traverse/",
  yubeng: "/hiking-in-china/southwest/yubeng-inner-kora/",
  "changbai-mountain": "/hiking-in-china/northeast/changbai-north-west-slopes/",
  "siguniang-dafeng": "/hiking-in-china/southwest/siguniang-dafeng-climb/",
  changchuanbi: "/hiking-in-china/southwest/changchuanbi-traverse/",
  "haba-snow-mountain": "/hiking-in-china/southwest/haba-summit-climb/",
  "wuyi-mountain": "/hiking-in-china/east/wuyi-tianyou-peak/",
  "laojun-mountain": "/hiking-in-china/central/laojun-mountain-golden-summit/",
  "maclehose-trail": "/hiking-in-china/south/maclehose-trail-1-2/",
  "longji-rice-terraces": "/hiking-in-china/south/longji-pingan-jinkeng/",
  yangshuo: "/hiking-in-china/south/yangshuo-li-river/",
};

const REGION_BY_SLUG = new Map(REGIONS.map((region) => [region.slug, region]));
const DESTINATION_BY_ID = new Map(DESTINATIONS.map((destination) => [destination.id, destination]));

for (const route of ROUTES) {
  route.originalUrl = ORIGINAL_ROUTE_URLS[route.id];
  const architecture = ROUTE_ARCH[route.id];
  if (!architecture) throw new Error(`Missing route architecture for ${route.id}`);
  route.interimUrl = architecture.url;
  Object.assign(route, architecture);
  route.url = NEW_ROUTE_URLS[route.id];
  route.regionName = REGION_BY_SLUG.get(route.regionSlug)?.name || route.macro;
  route.photo = ROUTE_PHOTOS[route.id];
  if (!route.photo) throw new Error(`Missing photo metadata for ${route.id}`);
  route.verified = route.num <= 12 ? "December 29, 2026" : "December 30, 2026";
  route.updated = route.num <= 12 ? "2026-12-29" : "2026-12-30";
}

const MACRO_ORDER = ["North", "Northeast", "East", "Central", "South", "Southwest", "Northwest"];

const GEAR_CATEGORIES = [
  {
    id: "hiking-boots",
    name: "Hiking Boots",
    intro: "Boots for wet stone steps, long staircases, scree descents and wide feet—tested in the conditions China’s trails actually create.",
    tests: "Wet grip, toe room, waterproofing, ankle support, durability and value.",
  },
  {
    id: "backpacks",
    name: "Backpacks & Daypacks",
    intro: "Packs for day hikes, village treks, multi-day traverses and travel days on Chinese trains and buses.",
    tests: "Carry comfort, ventilation, rain protection, weight, access and luggage compatibility.",
  },
  {
    id: "waterproof-hiking-jackets",
    name: "Waterproof Hiking Jackets",
    intro: "Shells for monsoon rain, cloud forest, high wind and the temperature swings of Sichuan and Yunnan.",
    tests: "Rain resistance, breathability, hood fit, weight, packability and durability.",
  },
  {
    id: "trekking-poles",
    name: "Trekking Poles",
    intro: "Poles for the long descents that define Chinese mountain routes, from Huangshan’s steps to Sichuan’s passes.",
    tests: "Lock security, vibration, grip comfort, folded size and long-term durability.",
  },
  {
    id: "headlamps",
    name: "Headlamps",
    intro: "Light for pre-dawn summit pushes, night climbs, guesthouses with unreliable power and early trail starts.",
    tests: "Beam quality, battery life, weight, cold performance, ease of use and backup power.",
  },
  {
    id: "water-filters",
    name: "Water Filters",
    intro: "Treatment for multi-day treks, village guesthouses and long ridgelines where resupply points are far apart.",
    tests: "Flow rate, weight, clogging, field maintenance, durability and clarity of instructions.",
  },
];

function withBase(value = "/") {
  const clean = value.startsWith("/") ? value : `/${value}`;
  if (!BASE_PATH) return clean;
  return clean === "/" ? `${BASE_PATH}/` : `${BASE_PATH}${clean}`;
}

function absoluteUrl(value = "/") {
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

function imageUrl(key) {
  return `${IMAGE_BASE}/${key}?v=${IMAGE_VERSION}`;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function decodeEntities(value = "") {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&nbsp;", " ");
}

function slugify(value = "") {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function write(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function jsonLdScripts(items) {
  return items
    .filter(Boolean)
    .map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(item).replaceAll("<", "\\u003c")}</script>`
    )
    .join("\n    ");
}

function makeHeroSvg(seedValue, palette, home = false) {
  const W = 1600;
  const H = 900;
  let seed = (Math.imul(seedValue || 1, 2654435761) >>> 0) || 1;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ridge = (baseY, amplitude, step, fill, opacity = 1) => {
    const points = [`-100,${H + 60}`];
    let x = -100;
    let high = true;
    while (x < W + 120) {
      const height = amplitude * (high ? 0.72 + rand() * 0.28 : 0.28 + rand() * 0.22);
      const peakX = x + step * (0.65 + rand() * 0.35);
      points.push(`${Math.round(peakX)},${Math.round(baseY - height)}`);
      const valleyX = peakX + step * (0.4 + rand() * 0.22);
      points.push(`${Math.round(valleyX)},${Math.round(baseY - amplitude * (0.1 + rand() * 0.12))}`);
      x = valleyX;
      high = !high;
    }
    points.push(`${W + 120},${H + 60}`);
    return `<polygon points="${points.join(" ")}" fill="${fill}" opacity="${opacity}"/>`;
  };

  const sunX = home ? 1105 : 1010 + ((seedValue || 1) % 4) * 95;
  const sunY = 232 + ((seedValue || 1) % 3) * 28;
  const sunR = home ? 112 : 88 + ((seedValue || 1) % 3) * 9;
  const hikerX = home ? 1145 : 1030 + ((seedValue || 1) % 4) * 82;
  const hikerY = 748 + ((seedValue || 1) % 3) * 8;
  const [m1, m2, m3] = palette.mountains;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.sky[0]}"/>
      <stop offset="0.62" stop-color="${palette.sky[1]}"/>
      <stop offset="1" stop-color="${palette.foreground}"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${palette.sun}" stop-opacity="0.98"/>
      <stop offset="0.55" stop-color="${palette.sun}" stop-opacity="0.82"/>
      <stop offset="1" stop-color="${palette.sun}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.foreground}" stop-opacity="0"/>
      <stop offset="1" stop-color="${palette.foreground}" stop-opacity="0.92"/>
    </linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="24"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="${sunX}" cy="${sunY}" r="${sunR * 2.2}" fill="url(#sun)" opacity="0.42"/>
  <circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="${palette.sun}" opacity="0.9"/>
  <ellipse cx="${700 + ((seedValue || 1) % 5) * 55}" cy="${600 + ((seedValue || 1) % 3) * 18}" rx="760" ry="94" fill="#f1ddbb" opacity="0.13" filter="url(#blur)"/>
  <g fill="none" stroke="#f4e2bd" stroke-opacity="0.075" stroke-width="1.4">
    <path d="M-40 610 C 260 480 410 610 720 505 S 1280 430 1650 545"/>
    <path d="M-40 660 C 260 540 440 655 760 560 S 1290 495 1650 600"/>
    <path d="M-40 710 C 250 605 470 700 790 620 S 1300 560 1650 655"/>
  </g>
  ${ridge(660, 255, 210, m1, 0.96)}
  ${ridge(728, 238, 180, m2, 0.98)}
  ${ridge(798, 170, 150, m3, 1)}
  ${ridge(860, 108, 130, palette.foreground, 1)}
  <path d="M1280 940 C 1375 840 1310 770 1435 695 C 1480 665 1500 620 1525 585" fill="none" stroke="${palette.sun}" stroke-opacity="0.22" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(${hikerX} ${hikerY}) scale(0.92)" fill="${palette.foreground}" opacity="0.88">
    <circle cx="28" cy="0" r="11"/>
    <path d="M19 14 C 10 27 12 48 16 64 L 21 64 L 27 43 L 34 68 L 41 67 L 37 37 L 49 32 L 55 12 L 43 8 L 33 20 Z"/>
    <path d="M14 62 L 7 91 L 14 92 L 21 70 Z"/>
    <path d="M35 64 L 41 91 L 48 90 L 41 61 Z"/>
    <path d="M55 16 L 70 88" fill="none" stroke="${palette.foreground}" stroke-width="4" stroke-linecap="round"/>
    <rect x="3" y="11" width="19" height="35" rx="8"/>
  </g>
  <rect y="560" width="${W}" height="340" fill="url(#bottomFade)"/>
</svg>`;
}

function nav(active = "") {
  const links = [
    { key: "destinations", label: "Destinations", href: "/destinations/" },
    { key: "routes", label: "Routes", href: "/hiking-in-china/" },
    { key: "gear", label: "Gear", href: "/gear/" },
    { key: "about", label: "About", href: "/about/" },
  ];

  return `<header class="site-header">
  <div class="nav-shell">
    <a class="brand" href="${withBase("/")}" aria-label="luzhe home">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M3 18.5 9.2 7l3.3 5.6L15 8.2l6 10.3H3Z" fill="currentColor"/><path d="m7.8 12.1 1.4 2.4 1.5-2.5" stroke="#141810" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
      <span class="brand-word">
        <span class="brand-name">luzhe</span>
        <span class="brand-cn">路者</span>
      </span>
    </a>
    <button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" data-nav-toggle><span class="sr-only">Menu</span></button>
    <nav class="nav-links" aria-label="Primary" data-nav-links>
      ${links
        .map(
          (link) =>
            `<a href="${withBase(link.href)}"${active === link.key ? ' aria-current="page"' : ""}>${link.label}</a>`
        )
        .join("\n      ")}
      <a class="nav-cta" href="${withBase("/hiking-in-china/")}">Find a trail</a>
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-about">
        <a class="brand" href="${withBase("/")}" aria-label="luzhe home">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M3 18.5 9.2 7l3.3 5.6L15 8.2l6 10.3H3Z" fill="currentColor"/></svg>
          </span>
          <span class="brand-word"><span class="brand-name">luzhe</span><span class="brand-cn">路者</span></span>
        </a>
        <p>Field-verified China hiking routes and practical planning guides for international hikers. Built around official sources, local rules and clear uncertainty.</p>
      </div>
      <div>
        <h2 class="footer-title">Explore</h2>
        <div class="footer-links">
          <a href="${withBase("/destinations/")}">Destinations</a>
          <a href="${withBase("/hiking-in-china/")}">Routes</a>
          <a href="${withBase("/gear/")}">Gear reviews</a>
          <a href="${withBase("/about/")}">About luzhe</a>
        </div>
      </div>
      <div>
        <h2 class="footer-title">Trust</h2>
        <div class="footer-links">
          <a href="${withBase("/about/#method")}">How we verify</a>
          <a href="https://github.com/jumpfrog/luzhe.com/blob/main/docs/wave1-verification.md" target="_blank" rel="noopener">Verification log</a>
          <a href="https://github.com/jumpfrog/luzhe.com/issues" target="_blank" rel="noopener">Report a correction</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 luzhe（路者）. Built for better trips.</span>
      <span>Prices and access checked ${VERIFIED}. Always confirm with official scenic-area notices.</span>
    </div>
  </div>
</footer>`;
}

function documentShell({ title, description, canonical, image, type = "website", jsonLd = [], body, bodyClass = "" }) {
  const fullTitle = title.includes("luzhe") ? title : `${title} | luzhe`;
  const ogImage = !image
    ? imageUrl(HOME_PHOTO.key)
    : /^https?:\/\//.test(image)
      ? image
      : absoluteUrl(image.replace(BASE_PATH, ""));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta name="theme-color" content="#0d100b">
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="luzhe">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <link rel="icon" href="${withBase("/assets/img/favicon.svg")}" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${withBase("/assets/css/style.css")}">
  ${jsonLdScripts(jsonLd)}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${body}
  <script src="${withBase("/assets/js/site.js")}" defer></script>
</body>
</html>
`;
}

function readDrafts() {
  const draftMap = new Map();
  for (const name of ["wave1-drafts.md", "wave2-drafts.md"]) {
    const file = path.join(ROOT, "docs", name);
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const parts = raw.split(/^## (\d+)\. .+$/gm);

    for (let index = 1; index < parts.length; index += 2) {
      const num = Number(parts[index]);
      let body = parts[index + 1] || "";
      const lines = body.split("\n");
      let start = 0;
      while (start < lines.length && lines[start].trim() === "") start += 1;
      if (lines[start]?.trim().startsWith("> **URL**:")) {
        while (
          start < lines.length &&
          (lines[start].trim() === "" || lines[start].trimStart().startsWith(">"))
        ) {
          start += 1;
        }
      }
      body = lines.slice(start).join("\n");
      body = body.replace(/\n---\s*$/, "").trim();
      body = body
        .replace(/^### /gm, "# ")
        .replace(/^#### /gm, "## ")
        .replace(/^##### /gm, "### ");
      draftMap.set(num, body);
    }
  }
  return draftMap;
}

function readExtras() {
  const extraMap = new Map();
  for (const name of ["wave1-expanded-guides.md", "wave2-expanded-guides.md"]) {
    const file = path.join(ROOT, "docs", name);
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const parts = raw.split(/^# (\d+)\. .+$/gm);
    for (let index = 1; index < parts.length; index += 2) {
      const num = Number(parts[index]);
      const body = (parts[index + 1] || "").replace(/\n---\s*$/, "").trim();
      if (body) extraMap.set(num, body);
    }
  }
  return extraMap;
}

function renderRouteMarkdown(markdown) {
  let html = marked.parse(markdown);
  html = html.replace(/<h1>[\s\S]*?<\/h1>\s*/i, "");

  html = html
    .replace(/<table>/g, '<div class="table-wrap"><table class="data-table">')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<code>(https?:\/\/[^<]+)<\/code>/g, '<a class="source-link" href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(
      /<p><strong>([^<]*\?)<\/strong><br\s*\/?>\s*([\s\S]*?)<\/p>/g,
      '<div class="faq-card"><h3 class="faq-q">$1</h3><p>$2</p></div>'
    )
    .replace(
      /<p><strong>(Last verified:[^<]+)<\/strong>\s*([\s\S]*?)<\/p>/g,
      '<p class="last-verified">$1</p><p>$2</p>'
    );

  const toc = [];
  const usedIds = new Map();
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (match, level, inner) => {
    const text = decodeEntities(inner.replace(/<[^>]+>/g, "")).trim();
    const base = slugify(text) || `section-${toc.length + 1}`;
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    if (level === "2") toc.push({ id, text });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });

  return { html, toc };
}

const SIX_ASPECTS = [
  ["eat", "Eat", "吃"],
  ["stay", "Stay", "住"],
  ["move", "Move", "行"],
  ["see", "See", "游"],
  ["buy", "Buy", "购"],
  ["enjoy", "Enjoy", "娱"],
];

function sixAspectHtml(route) {
  const data = ROUTE_SIX[route.id];
  if (!data) return "";
  return `<h2>Eat, stay, move, see, buy, enjoy</h2>
<p class="route-six-intro">Use these six practical lenses to plan the trip: what to eat, where to sleep, how to get around, what to see, what to book or buy, and how to enjoy the place beyond the checklist.</p>
<div class="six-grid">
${SIX_ASPECTS.map(([key, en, zh], index) => `<article class="six-card six-${key}">
  <div class="six-head"><span class="six-num">${String(index + 1).padStart(2, "0")}</span><h3>${en} · ${zh}</h3></div>
  <ul>
    ${(data[key] || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("\n    ")}
  </ul>
</article>`).join("\n")}
</div>`;
}

function breadcrumbHtml(items) {
  return `<div class="breadcrumb-wrap">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      ${items
        .map((item, index) => {
          const link = item.href
            ? `<a href="${withBase(item.href)}">${escapeHtml(item.label)}</a>`
            : `<span aria-current="page">${escapeHtml(item.label)}</span>`;
          return index === 0 ? link : `<span aria-hidden="true">/</span>${link}`;
        })
        .join("\n      ")}
    </nav>
  </div>
</div>`;
}

function routeCard(route, { showRank = true, lazy = true } = {}) {
  return `<article class="route-card" data-route-region="${route.macro}" data-route-id="${route.num}">
  <a class="route-card-media" href="${withBase(route.url)}" aria-label="${escapeHtml(route.cardTitle)}">
    <img src="${imageUrl(route.photo.key)}" alt="${escapeHtml(route.cardTitle)} in ${escapeHtml(route.area)}, China" width="1600" height="900"${lazy ? ' loading="lazy"' : ""}>
    ${showRank ? `<span class="route-rank">#${route.num}</span>` : ""}
  </a>
  <div class="route-card-body">
    <span class="route-card-region">${escapeHtml(route.regionName)} · ${escapeHtml(route.area)}</span>
    <h3><a href="${withBase(route.url)}">${escapeHtml(route.cardTitle)}</a></h3>
    <p>${escapeHtml(route.tagline)}</p>
    <div class="route-card-facts">
      <span>${escapeHtml(route.days)}</span>
      <span>Difficulty ${escapeHtml(route.difficulty)}</span>
      <span>${escapeHtml(route.best)}</span>
    </div>
  </div>
</article>`;
}

function regionPath(region) {
  return `/hiking-in-china/${region.slug}/`;
}

function routeRegionPath(region) {
  return regionPath(region);
}

function destinationRegionPath(region) {
  return `/destinations/${region.slug}/`;
}

function destinationPath(destination) {
  return `/destinations/${destination.regionSlug}/${destination.id}/`;
}

function routesForDestination(destination) {
  return ROUTES.filter((route) => route.destinationIds.includes(destination.id));
}

function destinationsForRegion(region) {
  return DESTINATIONS.filter((destination) => destination.regionSlug === region.slug);
}

function regionCard(region, channel = "routes") {
  const destinations = destinationsForRegion(region);
  const routeCount = ROUTES.filter((route) => route.regionSlug === region.slug).length;
  const href = channel === "destinations" ? destinationRegionPath(region) : routeRegionPath(region);
  const channelLabel = channel === "destinations" ? "Destination region" : "Route region";
  return `<article class="region-card">
  <a class="region-card-media" href="${withBase(href)}" aria-label="${escapeHtml(region.name)}">
    <img src="${imageUrl(region.heroKey)}" alt="${escapeHtml(region.name)} landscape" width="1600" height="900" loading="lazy">
  </a>
  <div class="region-card-body">
    <span class="route-card-region">${channelLabel}</span>
    <h3><a href="${withBase(href)}">${escapeHtml(region.name)}</a></h3>
    <p>${escapeHtml(region.blurb)}</p>
    <div class="route-card-facts">
      <span>${destinations.length} destinations</span>
      <span>${routeCount} routes</span>
    </div>
  </div>
</article>`;
}

function destinationCard(destination) {
  const region = REGION_BY_SLUG.get(destination.regionSlug);
  const routes = routesForDestination(destination);
  const shortIntro =
    destination.intro.length > 132 ? `${destination.intro.slice(0, 129).trim()}…` : destination.intro;
  return `<article class="dest-card" data-route-region="${destination.regionSlug}">
  <a class="dest-card-media" href="${withBase(destinationPath(destination))}" aria-label="${escapeHtml(destination.name)}">
    <img src="${imageUrl(destination.heroKey)}" alt="${escapeHtml(destination.name)} in ${escapeHtml(region.name)}, China" width="1600" height="900" loading="lazy">
  </a>
  <div class="dest-card-body">
    <span class="route-card-region">${escapeHtml(region.name)}</span>
    <h3><a href="${withBase(destinationPath(destination))}">${escapeHtml(destination.name)}</a></h3>
    <p>${escapeHtml(shortIntro)}</p>
    <div class="route-card-facts">
      <span>${routes.length} ${routes.length === 1 ? "route" : "routes"}</span>
      <span>${destination.comments.length} traveller notes</span>
    </div>
  </div>
</article>`;
}

function commentsHtml(destination) {
  return destination.comments
    .map(
      (comment) => `<figure class="comment-card">
  <blockquote>${escapeHtml(comment.text)}</blockquote>
  <figcaption><strong>${escapeHtml(comment.author)}</strong><span>${escapeHtml(comment.source)} · <a href="${comment.url}" target="_blank" rel="noopener">original report</a></span></figcaption>
</figure>`
    )
    .join("\n      ");
}

function photoCreditFor(key) {
  if (HOME_PHOTO.key === key) return HOME_PHOTO;
  const routeCredit = Object.values(ROUTE_PHOTOS).find((photo) => photo.key === key);
  if (routeCredit) return routeCredit;
  for (const photos of Object.values(GALLERIES)) {
    const match = photos.find((photo) => photo.key === key);
    if (match) return match;
  }
  return null;
}

function homeJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "luzhe",
      alternateName: "路者",
      url: absoluteUrl("/"),
      description:
        "Field-verified China hiking routes and practical planning guides for international hikers.",
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "luzhe",
      alternateName: "路者",
      url: absoluteUrl("/"),
      logo: absoluteUrl("/assets/img/favicon.svg"),
    },
  ];
}

function buildHome() {
  const featured = ROUTES.slice(0, 6);
  const heroImage = imageUrl(HOME_PHOTO.key);
  const body = `${nav("")}
<main id="main">
  <section class="hero" style="--hero-image:url('${heroImage}')">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Field-verified China hiking</p>
        <h1>Hike China<br>with <em>confidence.</em></h1>
        <p class="hero-dek">Practical routes, honest access rules and season-aware planning for the mountains, gorges and sacred trails that make China unforgettable.</p>
        <div class="hero-actions">
          <a class="btn btn-gold btn-arrow" href="${withBase("/hiking-in-china/")}">Explore the ${ROUTES.length} routes</a>
          <a class="btn btn-ghost" href="${withBase("/about/#method")}">How we verify</a>
        </div>
      </div>
      <aside class="hero-panel" aria-label="Start here">
        <p class="hero-panel-label">Start here</p>
        <h2>Tiger Leaping Gorge</h2>
        <p>Two days, 20–24 km, guesthouses every night and no guide required. The classic first multi-day trek in China.</p>
        <a href="${withBase("/hiking-in-china/southwest/tiger-leaping-gorge/high-trail/")}">Read the 2-day itinerary →</a>
        <div class="hero-stats">
          <div><strong>${ROUTES.length}</strong><span>verified routes</span></div>
          <div><strong>${DESTINATIONS.length}</strong><span>destinations</span></div>
          <div><strong>${MACRO_ORDER.length}</strong><span>macro regions</span></div>
        </div>
      </aside>
    </div>
    <a class="hero-credit" href="${HOME_PHOTO.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(HOME_PHOTO.author)} / ${escapeHtml(HOME_PHOTO.source)}</a>
  </section>

  <section class="trust-strip" aria-label="Why trust luzhe">
    <div class="container trust-grid">
      <div class="trust-item"><span class="trust-icon">01</span><div><strong>Official-source checks</strong><span>Tickets, booking rules and closures</span></div></div>
      <div class="trust-item"><span class="trust-icon">02</span><div><strong>2bulu route references</strong><span>Real tracks behind the planning notes</span></div></div>
      <div class="trust-item"><span class="trust-icon">03</span><div><strong>Passport-ready advice</strong><span>ID rules for international visitors</span></div></div>
      <div class="trust-item"><span class="trust-icon">04</span><div><strong>Season-aware planning</strong><span>Ice, monsoon and weather windows</span></div></div>
    </div>
  </section>

  <section class="section section-tight" id="channels">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Three channels</p>
          <h2>Choose the place, the route or the gear.</h2>
        </div>
      </div>
      <div class="channel-grid">
        <a class="channel-card" style="--channel-image:url('${imageUrl(HOME_PHOTO.key)}')" href="${withBase("/destinations/")}">
          <span>Destinations</span><h3>Choose the place.</h3><p>Food, beds, transport, walks, tickets and evening plans, with notes from earlier travellers.</p><em>${DESTINATIONS.length} destination guides →</em>
        </a>
        <a class="channel-card" style="--channel-image:url('${imageUrl("tiger-leaping-gorge-hero.jpg")}')" href="${withBase("/hiking-in-china/")}">
          <span>Routes</span><h3>Pick the trail.</h3><p>Every route by region, with distance, difficulty, access rules and a 2bulu track reference.</p><em>${ROUTES.length} field-checked routes →</em>
        </a>
        <a class="channel-card channel-card-gear" href="${withBase("/gear/")}">
          <span>Gear</span><h3>Prepare the kit.</h3><p>Boots, packs, shells, poles, lamps and filters tested for the conditions China’s trails create.</p><em>Reviews in progress →</em>
        </a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Wave 1 + Wave 2 · ${ROUTES.length} field-checked routes</p>
          <h2>The trails that belong on a first China hiking list.</h2>
          <p>Ranked for international hikers by iconic scenery, access, planning clarity and how well each route fits a real trip.</p>
        </div>
        <a class="section-link" href="${withBase("/hiking-in-china/")}">See all ${ROUTES.length}</a>
      </div>
      <div class="route-grid">
        ${featured.map((route) => routeCard(route)).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section section-sand">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Choose by trip style</p>
          <h2>Three ways to start planning.</h2>
        </div>
      </div>
      <div class="value-grid" style="--card-text:#141810">
        <article class="about-list-item">
          <span class="chip">First time in China</span>
          <h3 style="font-family:var(--font-head);font-size:24px;margin:18px 0 8px;letter-spacing:-.03em">Icons with easy logistics</h3>
          <p style="margin:0 0 18px;color:var(--muted);font-size:16px">Zhangjiajie, the Great Wall, Huangshan and Mount Tai. Big scenery with straightforward transport and ticketing.</p>
          <a class="section-link" href="${withBase("/hiking-in-china/east/")}">Browse East China</a>
        </article>
        <article class="about-list-item">
          <span class="chip">Classic multi-day treks</span>
          <h3 style="font-family:var(--font-head);font-size:24px;margin:18px 0 8px;letter-spacing:-.03em">Guesthouses and mountain villages</h3>
          <p style="margin:0 0 18px;color:var(--muted);font-size:16px">Tiger Leaping Gorge and Yubeng. Real trekking days, village beds and clear route logic for independent hikers.</p>
          <a class="section-link" href="${withBase("/hiking-in-china/southwest/tiger-leaping-gorge/high-trail/")}">Start with Tiger Leaping Gorge</a>
        </article>
        <article class="about-list-item">
          <span class="chip">Culture + mountains</span>
          <h3 style="font-family:var(--font-head);font-size:24px;margin:18px 0 8px;letter-spacing:-.03em">Sacred peaks and temple trails</h3>
          <p style="margin:0 0 18px;color:var(--muted);font-size:16px">Mount Hua, Mount Emei and Yading. Combine big landscapes with pilgrimage culture, temples and local food.</p>
          <a class="section-link" href="${withBase("/hiking-in-china/northwest/mount-hua/")}">Explore sacred mountains</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-ink">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Why luzhe</p>
          <h2>Less inspiration. More useful truth.</h2>
          <p>China's best trails are not hard to find. The hard part is knowing which gate to use, what is closed this week and whether your passport will work at the ticket window. That is the job we do.</p>
        </div>
        <a class="section-link" href="${withBase("/about/#method")}">Read our method</a>
      </div>
      <div class="value-grid">
        <article class="value-card"><span class="num">01</span><h3>Field-ready route snapshots</h3><p>Distance, ascent, difficulty, best months, gate or trailhead, and the practical details that change your day.</p></article>
        <article class="value-card"><span class="num">02</span><h3>Passport and booking clarity</h3><p>What is real-name, what needs a separate reservation, and when international visitors should use a staffed channel.</p></article>
        <article class="value-card"><span class="num">03</span><h3>Uncertainty is stated plainly</h3><p>If a route is weather-dependent, seasonally closed or changing during construction, we put that at the top — not in a footnote.</p></article>
      </div>
    </div>
  </section>

  <section class="cta-band" style="--cta-image:url('${heroImage}')">
    <div class="container cta-inner">
      <div>
        <h2>Pick a trail. Know before you go.</h2>
        <p>Every luzhe route includes a 2bulu reference, official booking rules and a last-verified date.</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-gold btn-arrow" href="${withBase("/hiking-in-china/")}">Browse all routes</a>
        <a class="btn btn-ghost" href="${withBase("/about/")}">About luzhe</a>
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    "index.html",
    documentShell({
      title: "luzhe | Field-verified China hiking routes",
      description:
        "Field-verified China hiking routes with practical route notes, official booking rules, seasonal closures and passport advice for international hikers.",
      canonical: absoluteUrl("/"),
      image: imageUrl(HOME_PHOTO.key),
      jsonLd: homeJsonLd(),
      body,
      bodyClass: "home-page",
    })
  );
}

function buildRoutesChannel() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "China Hiking",
    url: absoluteUrl("/hiking-in-china/"),
    description:
      `${ROUTES.length} field-verified routes across ${REGIONS.length} regions and ${DESTINATIONS.length} destinations in China.`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: REGIONS.map((region, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: region.name,
        url: absoluteUrl(regionPath(region)),
      })),
    },
  };

  const routeIndex = REGIONS.map((region) => {
    const routes = ROUTES.filter((route) => route.regionSlug === region.slug);
    return `<div class="route-index-col">
      <h3><a href="${withBase(regionPath(region))}">${escapeHtml(region.name)}</a></h3>
      <ul class="route-index-list">
        ${routes.map((route) => `<li><a href="${withBase(route.url)}">${escapeHtml(route.cardTitle)}</a><span>${escapeHtml(route.days)}</span></li>`).join("\n        ")}
      </ul>
    </div>`;
  }).join("\n      ");

  const body = `${nav("routes")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl(HOME_PHOTO.key)}')">
    <div class="container">
      <p class="eyebrow">Hiking in China · Channel</p>
      <h1>China hiking routes,<br>field-verified.</h1>
      <p>Start with a region, choose a destination, then pick the route that fits your days and experience. ${ROUTES.length} field-checked routes across ${DESTINATIONS.length} destinations.</p>
    </div>
    <a class="hero-credit" href="${HOME_PHOTO.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(HOME_PHOTO.author)} / ${escapeHtml(HOME_PHOTO.source)}</a>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Hiking in China" },
  ])}
  <section class="section" id="regions">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Step 1 · Choose a region</p>
          <h2>Seven regions, seven different versions of China.</h2>
          <p>Each region page collects its destinations, routes, seasons and practical planning notes in one place.</p>
        </div>
      </div>
      <div class="region-grid">
        ${REGIONS.map((region) => regionCard(region, "routes")).join("\n        ")}
      </div>
    </div>
  </section>
  <section class="section section-sand" id="destinations">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Destinations channel</p>
          <h2>Prefer to choose the place first?</h2>
          <p>Destinations now live in their own channel, with food, beds, transport, walks, tickets and evening plans woven into one continuous guide.</p>
        </div>
        <a class="section-link" href="${withBase("/destinations/")}">Open Destinations</a>
      </div>
      <div class="channel-link-row">
        <a class="channel-link-card" href="${withBase("/destinations/")}"><strong>Destinations</strong><span>${DESTINATIONS.length} place guides →</span></a>
        <a class="channel-link-card" href="${withBase("/gear/")}"><strong>Gear</strong><span>China-specific reviews in progress →</span></a>
      </div>
    </div>
  </section>
  <section class="section" id="route-list">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Step 3 · Choose a route</p>
          <h2>Every route, organised by region.</h2>
          <p>Long routes can cross more than one destination; open a destination to see how the pieces fit together.</p>
        </div>
      </div>
      <div class="route-index-grid">
        ${routeIndex}
      </div>
    </div>
  </section>
  <section class="section section-ink">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">What “verified” means</p>
          <h2>Three checks behind every route.</h2>
          <p>We do not pretend that a website can replace the weather forecast or the ticket office. We do make the moving parts visible.</p>
        </div>
        <a class="section-link" href="${withBase("/about/#method")}">Read the full method</a>
      </div>
      <div class="value-grid">
        <article class="value-card"><span class="num">01</span><h3>Track evidence</h3><p>A 2bulu GPS reference or track collection is recorded on each route page, with the caveat when the track covers an extended or shorter variant.</p></article>
        <article class="value-card"><span class="num">02</span><h3>Official access rules</h3><p>Ticket prices, real-name reservations, passport handling, guide rules and special permits are checked against scenic-area or government sources.</p></article>
        <article class="value-card"><span class="num">03</span><h3>Seasonal reality</h3><p>Monsoon, ice, peak crowds, cableway maintenance and route rotations are written into the page instead of hidden in fine print.</p></article>
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    "hiking-in-china/index.html",
    documentShell({
      title: `Hiking in China: ${ROUTES.length} Routes Across ${REGIONS.length} Regions | luzhe`,
      description:
        `Explore China hiking by region and destination: ${ROUTES.length} field-verified routes with food, stay, transport, ticket and local advice.`,
      canonical: absoluteUrl("/hiking-in-china/"),
      image: imageUrl(HOME_PHOTO.key),
      jsonLd: [collectionJsonLd],
      body,
      bodyClass: "hub-page",
    })
  );
}

function buildDestinationsChannel() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "China Destinations",
    url: absoluteUrl("/destinations/"),
    description: `${DESTINATIONS.length} destination guides for hiking in China, with food, stay, transport and traveller notes.`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: DESTINATIONS.map((destination, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: destination.name,
        url: absoluteUrl(destinationPath(destination)),
      })),
    },
  };

  const body = `${nav("destinations")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl(HOME_PHOTO.key)}')">
    <div class="container">
      <p class="eyebrow">Destinations · ${REGIONS.length} regions · ${DESTINATIONS.length} places</p>
      <h1>Places first.<br>Then the trail.</h1>
      <p>Choose a destination for food, beds, transport, walks, tickets and evening plans—all written as one continuous guide, with notes from earlier travellers.</p>
    </div>
    <a class="hero-credit" href="${HOME_PHOTO.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(HOME_PHOTO.author)} / ${escapeHtml(HOME_PHOTO.source)}</a>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Destinations" },
  ])}
  <section class="section" id="regions">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Browse by region</p>
          <h2>Seven regions, ${DESTINATIONS.length} places.</h2>
          <p>Start broad, then narrow to the place that fits your season and travel style.</p>
        </div>
      </div>
      <div class="region-grid">
        ${REGIONS.map((region) => regionCard(region, "destinations")).join("\n        ")}
      </div>
    </div>
  </section>
  <section class="section section-sand" id="destinations">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">All destinations</p>
          <h2>Find the place that matches your trip.</h2>
          <p>Each destination page combines eating, sleeping, moving, sightseeing, booking and evening plans—then links to the routes that pass through it.</p>
        </div>
      </div>
      <div class="dest-grid">
        ${DESTINATIONS.map((destination) => destinationCard(destination)).join("\n        ")}
      </div>
    </div>
  </section>
  <section class="section section-ink">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">What is inside a destination guide</p>
          <h2>Not six boxes. One usable plan.</h2>
        </div>
      </div>
      <div class="value-grid">
        <article class="value-card"><span class="num">01</span><h3>Eat, sleep and settle in</h3><p>Where to base yourself, what to order and how to handle altitude, cold or remote villages.</p></article>
        <article class="value-card"><span class="num">02</span><h3>Move and see</h3><p>Transport, gates, trailheads, viewpoints and the sequence that makes the day work.</p></article>
        <article class="value-card"><span class="num">03</span><h3>Book, buy and enjoy</h3><p>Tickets, permits, supplies, local purchases and the evening or sunrise worth staying for.</p></article>
      </div>
    </div>
  </section>
  <section class="cta-band" style="--cta-image:url('${imageUrl("tiger-leaping-gorge-hero.jpg")}')">
    <div class="container cta-inner">
      <div>
        <h2>Already know the place? Pick the route.</h2>
        <p>The Routes channel lists every trail by region, with distance, difficulty and access rules.</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-gold btn-arrow" href="${withBase("/hiking-in-china/")}">Open Routes</a>
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    "destinations/index.html",
    documentShell({
      title: `China Destinations: ${DESTINATIONS.length} Place Guides for Hikers | luzhe`,
      description: `Browse ${DESTINATIONS.length} China hiking destinations across ${REGIONS.length} regions, with food, stay, transport, tickets and traveller notes.`,
      canonical: absoluteUrl("/destinations/"),
      image: imageUrl(HOME_PHOTO.key),
      jsonLd: [jsonLd],
      body,
      bodyClass: "destinations-channel-page",
    })
  );
}

function buildGearChannel() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Outdoor Gear for China",
    url: absoluteUrl("/gear/"),
    description: "China-specific outdoor gear reviews for wet stone, monsoon rain, high altitude and multi-day village treks.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GEAR_CATEGORIES.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: absoluteUrl(`/gear/${category.id}/`),
      })),
    },
  };

  const body = `${nav("gear")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl("wugong-mountain-hero.jpg")}')">
    <div class="container">
      <p class="eyebrow">Gear · China-specific testing</p>
      <h1>Gear for the trails<br>China actually has.</h1>
      <p>Wet stone steps, monsoon rain, long staircases, high altitude and unreliable resupply—the conditions most generic gear reviews ignore.</p>
    </div>
    <a class="hero-credit" href="${photoCreditFor("wugong-mountain-hero.jpg").page}" target="_blank" rel="noopener">Photo: ${escapeHtml(photoCreditFor("wugong-mountain-hero.jpg").author)} / ${escapeHtml(photoCreditFor("wugong-mountain-hero.jpg").source)}</a>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Gear" },
  ])}
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">How we will test</p>
          <h2>Field-tested, not spec-copied.</h2>
          <p>Reviews are in progress. We will publish only products we have used in real Chinese trail conditions, with test notes, limits and honest alternatives.</p>
        </div>
        <a class="section-link" href="${withBase("/about/#method")}">Read the method</a>
      </div>
      <div class="value-grid">
        <article class="value-card"><span class="num">01</span><h3>Real trail conditions</h3><p>Wet stone, mud, dust, altitude, long stair descents and multi-day loads.</p></article>
        <article class="value-card"><span class="num">02</span><h3>Transparent samples</h3><p>Self-purchased, borrowed or brand-supplied—every source is disclosed.</p></article>
        <article class="value-card"><span class="num">03</span><h3>No fake scores</h3><p>No invented lab tests, no paid rankings and no ratings before testing.</p></article>
      </div>
    </div>
  </section>
  <section class="section section-sand">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Planned categories</p>
          <h2>Where we will start.</h2>
        </div>
      </div>
      <div class="gear-grid">
        ${GEAR_CATEGORIES.map(
          (category) => `<article class="gear-card">
          <span class="gear-status">Reviews in progress</span>
          <h3><a href="${withBase(`/gear/${category.id}/`)}">${escapeHtml(category.name)}</a></h3>
          <p>${escapeHtml(category.intro)}</p>
        </article>`
        ).join("\n        ")}
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    "gear/index.html",
    documentShell({
      title: "Outdoor Gear Reviews for Hiking in China | luzhe",
      description: "China-specific outdoor gear reviews for wet stone, monsoon rain, high altitude and multi-day treks. Field testing in progress.",
      canonical: absoluteUrl("/gear/"),
      image: imageUrl("wugong-mountain-hero.jpg"),
      jsonLd: [jsonLd],
      body,
      bodyClass: "gear-channel-page",
    })
  );
}

function buildGearCategoryPage(category) {
  const body = `${nav("gear")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl("mount-emei-hero.jpg")}')">
    <div class="container">
      <p class="eyebrow">Gear category · Reviews in progress</p>
      <h1>${escapeHtml(category.name)}</h1>
      <p>${escapeHtml(category.intro)}</p>
    </div>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Gear", href: "/gear/" },
    { label: category.name },
  ])}
  <section class="section">
    <div class="container about-grid">
      <div>
        <p class="eyebrow eyebrow-dark">Testing brief</p>
        <h2>What we will test.</h2>
        <p>${escapeHtml(category.tests)}</p>
        <p>No review will be published until the product has been used in real trail conditions and the sample source, test length and limits are recorded.</p>
        <div class="hero-actions">
          <a class="btn btn-dark btn-arrow" href="${withBase("/hiking-in-china/")}">Browse routes</a>
          <a class="btn btn-gold" href="${withBase("/gear/")}">All gear categories</a>
        </div>
      </div>
      <div>
        <div class="about-list">
          <div class="about-list-item"><strong>Status</strong><span>Reviews in progress. No published ranking yet.</span></div>
          <div class="about-list-item"><strong>Test conditions</strong><span>Wet stone, long stair descents, monsoon rain, altitude or multi-day loads where relevant.</span></div>
          <div class="about-list-item"><strong>Transparency</strong><span>Sample source, price check date, pros, cons and alternatives will be shown.</span></div>
        </div>
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    `gear/${category.id}/index.html`,
    documentShell({
      title: `${category.name} Reviews for China Hiking | luzhe`,
      description: `${category.intro} Reviews in progress.`,
      canonical: absoluteUrl(`/gear/${category.id}/`),
      image: imageUrl("mount-emei-hero.jpg"),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${category.name} Reviews`,
          url: absoluteUrl(`/gear/${category.id}/`),
          description: category.intro,
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Gear", item: absoluteUrl("/gear/") },
            { "@type": "ListItem", position: 3, name: category.name, item: absoluteUrl(`/gear/${category.id}/`) },
          ],
        },
      ],
      body,
      bodyClass: "gear-category-page",
    })
  );
}

function buildRegionPage(region, channel = "routes") {
  const isDestinations = channel === "destinations";
  const destinations = destinationsForRegion(region);
  const routes = ROUTES.filter((route) => route.regionSlug === region.slug);
  const credit = photoCreditFor(region.heroKey);
  const otherRegions = REGIONS.filter((item) => item.slug !== region.slug);
  const basePath = isDestinations ? destinationRegionPath(region) : routeRegionPath(region);
  const channelLabel = isDestinations ? "Destinations" : "Routes";
  const channelHref = isDestinations ? "/destinations/" : "/hiking-in-china/";
  const crossChannelPath = isDestinations ? routeRegionPath(region) : destinationRegionPath(region);
  const crossChannelLabel = isDestinations ? "Open Routes" : "Open Destinations";
  const crossChannelText = isDestinations
    ? "Looking for route detail instead? The Routes channel has the trails, access rules and day-by-day plans."
    : "Prefer to choose the place first? The Destinations channel covers food, beds, transport and traveller notes.";
  const listItems = isDestinations ? destinations : routes;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${region.name} ${channelLabel}`,
      url: absoluteUrl(basePath),
      description: region.blurb,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: listItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name || item.cardTitle,
          url: absoluteUrl(item.id ? destinationPath(item) : item.url),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: channelLabel, item: absoluteUrl(channelHref) },
        { "@type": "ListItem", position: 3, name: region.name, item: absoluteUrl(basePath) },
      ],
    },
  ];

  const destinationSection = isDestinations
    ? `<section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Destinations in ${escapeHtml(region.name)}</p>
          <h2>Pick the place first. The route follows.</h2>
          <p>Each destination page brings food, beds, transport, sightseeing, tickets and evening plans together in one continuous guide.</p>
        </div>
      </div>
      <div class="dest-grid">
        ${destinations.map((destination) => destinationCard(destination)).join("\n        ")}
      </div>
    </div>
  </section>`
    : "";
  const routeSection = !isDestinations
    ? `<section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Routes in ${escapeHtml(region.name)}</p>
          <h2>Every route in this region.</h2>
          <p>Long routes can cross more than one destination; open a destination guide from the route page to see how the pieces fit together.</p>
        </div>
      </div>
      <div class="route-grid">
        ${routes.map((route) => routeCard(route)).join("\n        ")}
      </div>
    </div>
  </section>`
    : "";

  const body = `${nav(isDestinations ? "destinations" : "routes")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl(region.heroKey)}')">
    <div class="container">
      <p class="eyebrow">${channelLabel} · ${destinations.length} destinations · ${routes.length} routes</p>
      <h1>${escapeHtml(region.name)}</h1>
      <p>${escapeHtml(region.blurb)}</p>
    </div>
    ${credit ? `<a class="hero-credit" href="${credit.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(credit.author)} / ${escapeHtml(credit.source)}</a>` : ""}
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: channelLabel, href: channelHref },
    { label: region.name },
  ])}
  ${destinationSection}
  ${routeSection}
  <section class="section section-sand">
    <div class="container cta-inner">
      <div>
        <p class="eyebrow eyebrow-dark">${crossChannelLabel}</p>
        <h2>${escapeHtml(region.name)} in the other channel.</h2>
        <p>${escapeHtml(crossChannelText)}</p>
      </div>
      <div class="cta-actions">
        <a class="btn btn-dark btn-arrow" href="${withBase(crossChannelPath)}">${crossChannelLabel}</a>
      </div>
    </div>
  </section>
  <section class="section section-ink">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Continue exploring</p>
          <h2>Other regions.</h2>
        </div>
      </div>
      <div class="region-link-row">
        ${otherRegions.map((item) => `<a href="${withBase(isDestinations ? destinationRegionPath(item) : routeRegionPath(item))}">${escapeHtml(item.name)} <span>→</span></a>`).join("\n        ")}
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    `${basePath.replace(/^\//, "")}index.html`,
    documentShell({
      title: `${region.name} ${isDestinations ? "Destinations" : "Hiking Routes"} & Trails | luzhe`,
      description: `${region.blurb} Explore ${destinations.length} destinations and ${routes.length} field-verified routes.`,
      canonical: absoluteUrl(basePath),
      image: imageUrl(region.heroKey),
      jsonLd,
      body,
      bodyClass: `region-page ${isDestinations ? "destination-region-page" : "route-region-page"}`,
    })
  );
}

function buildDestinationPage(destination) {
  const region = REGION_BY_SLUG.get(destination.regionSlug);
  const routes = routesForDestination(destination);
  const nearby = destinationsForRegion(region).filter((item) => item.id !== destination.id).slice(0, 5);
  const credit = photoCreditFor(destination.heroKey);
  const story = destination.sections
    .map(
      (section) => `<section class="destination-chapter">
        <h2>${escapeHtml(section.heading)}</h2>
        <p>${escapeHtml(section.text)}</p>
      </section>`
    )
    .join("\n      ");
  const galleryPhotos = (destination.galleryKeys || [])
    .map((key) => {
      for (const photos of Object.values(GALLERIES)) {
        const match = photos.find((photo) => photo.key === key);
        if (match) return match;
      }
      return null;
    })
    .filter(Boolean)
    .map(
      (photo) => `<figure class="gallery-card">
        <img src="${imageUrl(photo.key)}" alt="${escapeHtml(photo.caption)}" width="1200" height="800" loading="lazy">
        <figcaption>${escapeHtml(photo.caption)}<span>Photo: <a href="${photo.page}" target="_blank" rel="noopener">${escapeHtml(photo.author)}</a> · ${escapeHtml(photo.source)}</span></figcaption>
      </figure>`
    )
    .join("\n      ");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: destination.name,
      description: destination.intro,
      url: absoluteUrl(destinationPath(destination)),
      image: imageUrl(destination.heroKey),
      containedInPlace: { "@type": "AdministrativeArea", name: region.name },
      touristType: ["Hiking", "Culture", "Nature"],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Hiking in China", item: absoluteUrl("/hiking-in-china/") },
        { "@type": "ListItem", position: 3, name: region.name, item: absoluteUrl(regionPath(region)) },
        { "@type": "ListItem", position: 4, name: destination.name, item: absoluteUrl(destinationPath(destination)) },
      ],
    },
  ];

  const body = `${nav("destinations")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl(destination.heroKey)}')">
    <div class="container">
      <p class="eyebrow">Destination · ${escapeHtml(region.name)}</p>
      <h1>${escapeHtml(destination.name)}</h1>
      <p>${escapeHtml(destination.intro)}</p>
      <div class="route-hero-meta">
        <span class="chip chip-dark">${routes.length} ${routes.length === 1 ? "route" : "routes"}</span>
        <span class="chip chip-dark">${destination.comments.length} traveller notes</span>
        <span class="chip chip-dark">Verified Dec 2026</span>
      </div>
    </div>
    ${credit ? `<a class="hero-credit" href="${credit.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(credit.author)} / ${escapeHtml(credit.source)}</a>` : ""}
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations/" },
    { label: region.name, href: destinationRegionPath(region) },
    { label: destination.name },
  ])}
  <section class="destination-main">
    <div class="container destination-layout">
      <article class="destination-story">
        ${story}
      </article>
      <aside class="destination-aside">
        <p class="toc-title">Routes through ${escapeHtml(destination.name)}</p>
        <div class="destination-route-links">
          ${routes.map((route) => `<a href="${withBase(route.url)}"><strong>${escapeHtml(route.cardTitle)}</strong><span>${escapeHtml(route.days)} · Difficulty ${escapeHtml(route.difficulty)}</span></a>`).join("\n          ")}
        </div>
        <div class="toc-cta">
          <strong>${destination.comments.length} traveller notes</strong>
          <span>Short community summaries with links to the original reports.</span>
        </div>
      </aside>
    </div>
  </section>
  ${galleryPhotos ? `<section class="destination-gallery-section"><div class="container"><div class="route-gallery-grid">${galleryPhotos}</div></div></section>` : ""}
  <section class="destination-routes-section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Walk it</p>
          <h2>Routes through ${escapeHtml(destination.name)}.</h2>
        </div>
      </div>
      <div class="route-grid">
        ${routes.map((route) => routeCard(route)).join("\n        ")}
      </div>
    </div>
  </section>
  <section class="comments-section" id="traveller-notes">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Traveller notes</p>
          <h2>What earlier travellers noticed.</h2>
          <p>Short notes synthesised from public trip reports on 2bulu, 8264, Mafengwo and Lvye. Each note links to the original report for context.</p>
        </div>
      </div>
      <div class="comment-grid">
        ${commentsHtml(destination)}
      </div>
    </div>
  </section>
  ${
    nearby.length
      ? `<section class="destination-nearby"><div class="container"><div class="section-head"><div><p class="eyebrow eyebrow-dark">Keep moving</p><h2>Nearby destinations in ${escapeHtml(region.name)}.</h2></div><a class="section-link" href="${withBase(regionPath(region))}">All in ${escapeHtml(region.name)}</a></div><div class="region-link-row">${nearby.map((item) => `<a href="${withBase(destinationPath(item))}">${escapeHtml(item.name)} <span>→</span></a>`).join("")}</div></div></section>`
      : ""
  }
</main>
${footer()}`;

  write(
    `${destinationPath(destination).replace(/^\//, "")}index.html`,
    documentShell({
      title: `${destination.name} Travel Guide: Eat, Stay, Hike & Traveller Notes | luzhe`,
      description: destination.intro,
      canonical: absoluteUrl(destinationPath(destination)),
      image: imageUrl(destination.heroKey),
      jsonLd,
      body,
      bodyClass: "destination-page",
    })
  );
}

function buildRoutePage(route, markdown) {
  const { html, toc } = renderRouteMarkdown(markdown);
  const region = REGION_BY_SLUG.get(route.regionSlug);
  const primaryDestination = DESTINATION_BY_ID.get(route.destinationId);
  const routeDestinations = route.destinationIds.map((id) => DESTINATION_BY_ID.get(id)).filter(Boolean);
  const heroTitle = escapeHtml(route.h1).replace(
    /\b(2|5)-Day\b/g,
    '<span class="nowrap">$&</span>'
  );
  const tocLinks = toc
    .map((item) => `<a href="#${item.id}">${escapeHtml(item.text)}</a>`)
    .join("\n        ");
  const tocMobileLinks = toc
    .map((item) => `<a href="#${item.id}">${escapeHtml(item.text)}</a>`)
    .join("\n        ");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: route.h1,
    description: route.meta,
    datePublished: route.updated,
    dateModified: route.updated,
    inLanguage: "en",
    mainEntityOfPage: absoluteUrl(route.url),
    image: imageUrl(route.photo.key),
    author: { "@type": "Organization", name: "luzhe", alternateName: "路者", url: absoluteUrl("/") },
    publisher: { "@type": "Organization", name: "luzhe", alternateName: "路者", url: absoluteUrl("/") },
    about: { "@type": "TouristAttraction", name: route.cardTitle },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Routes", item: absoluteUrl("/hiking-in-china/") },
      { "@type": "ListItem", position: 3, name: region.name, item: absoluteUrl(routeRegionPath(region)) },
      { "@type": "ListItem", position: 4, name: route.cardTitle, item: absoluteUrl(route.url) },
    ],
  };

  const related = [
    ...ROUTES.filter((item) => item.num !== route.num && item.macro === route.macro),
    ...ROUTES.filter((item) => item.num !== route.num && item.macro !== route.macro),
  ].slice(0, 3);

  const alert = route.alert
    ? `<div class="route-alert"><strong>Before you go:</strong> ${escapeHtml(route.alertText)}</div>`
    : "";
  const gallery = GALLERIES[route.id] || [];
  const gallerySection =
    gallery.length > 0
      ? `<section class="route-gallery-section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Field gallery</p>
          <h2>More scenes from ${escapeHtml(route.cardTitle)}.</h2>
        </div>
      </div>
      <div class="route-gallery-grid">
        ${gallery
          .map(
            (photo) => `<figure class="gallery-card">
          <img src="${imageUrl(photo.key)}" alt="${escapeHtml(photo.caption)}" width="1200" height="800" loading="lazy">
          <figcaption>${escapeHtml(photo.caption)}<span>Photo: <a href="${photo.page}" target="_blank" rel="noopener">${escapeHtml(photo.author)}</a> · ${escapeHtml(photo.source)}</span></figcaption>
        </figure>`
          )
          .join("\n        ")}
      </div>
    </div>
  </section>`
      : "";
  const destinationStrip = `<section class="route-destinations">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Destinations on this route</p>
          <h2>Where this route takes you.</h2>
          <p>Longer routes pass through several places. Open each destination for food, beds, transport, walks, tickets and traveller notes.</p>
        </div>
      </div>
      <div class="route-destination-list">
        ${routeDestinations
          .map((destination) => {
            const linkedRoutes = routesForDestination(destination);
            return `<a class="route-destination-link" href="${withBase(destinationPath(destination))}">
          <span>${escapeHtml(REGION_BY_SLUG.get(destination.regionSlug).name)}</span>
          <strong>${escapeHtml(destination.name)}</strong>
          <em>${linkedRoutes.length} ${linkedRoutes.length === 1 ? "route" : "routes"} through here →</em>
        </a>`;
          })
          .join("\n        ")}
      </div>
    </div>
  </section>`;

  const body = `${nav("routes")}
<main id="main">
  <section class="route-hero" style="--hero-image:url('${imageUrl(route.photo.key)}')">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Route ${String(route.num).padStart(2, "0")} · ${escapeHtml(region.name)} · ${escapeHtml(primaryDestination.name)}</p>
        <h1>${heroTitle}</h1>
        <p class="route-hero-dek">${escapeHtml(route.tagline)}</p>
        <div class="route-hero-meta">
          <span class="chip chip-dark">${escapeHtml(route.days)}</span>
          <span class="chip chip-dark">${escapeHtml(route.distance)}</span>
          <span class="chip chip-dark">Difficulty ${escapeHtml(route.difficulty)}</span>
          <span class="chip chip-dark">${escapeHtml(route.best)}</span>
        </div>
      </div>
      <aside class="status-card">
        <div class="status-line"><span class="status-dot${route.alert ? " amber" : ""}"></span>${escapeHtml(route.badge)}</div>
        <p>Researched for international hikers. Ticket, access and closure notes were last verified on ${route.verified}.</p>
        <a href="#route-article">Read the full guide →</a>
      </aside>
    </div>
    <a class="hero-credit" href="${route.photo.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(route.photo.author)} / ${escapeHtml(route.photo.source)}</a>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "Routes", href: "/hiking-in-china/" },
    { label: region.name, href: routeRegionPath(region) },
    { label: route.cardTitle },
  ])}
  <section class="route-main" id="route-article">
    <div class="container route-layout">
      <aside class="toc" aria-label="On this page">
        <p class="toc-title">On this page</p>
        <nav>
        ${tocLinks}
        </nav>
        <div class="toc-cta">
          <strong>Plan with the snapshot</strong>
          <span>Prices and access checked ${route.verified}. Confirm again before travel.</span>
        </div>
      </aside>
      <article class="prose">
        <details class="toc-mobile">
          <summary>On this page</summary>
          <nav>
          ${tocMobileLinks}
          </nav>
        </details>
        ${alert}
        ${html}
      </article>
    </div>
  </section>
  ${destinationStrip}
  ${gallerySection}
  <section class="related-section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Keep planning</p>
          <h2>More China routes.</h2>
        </div>
        <a class="section-link" href="${withBase("/hiking-in-china/")}">All ${ROUTES.length} routes</a>
      </div>
      <div class="route-grid">
        ${related.map((item) => routeCard(item, { showRank: true })).join("\n        ")}
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    `${route.url.replace(/^\//, "")}index.html`,
    documentShell({
      title: route.title,
      description: route.meta,
      canonical: absoluteUrl(route.url),
      image: imageUrl(route.photo.key),
      type: "article",
      jsonLd: [articleJsonLd, breadcrumbJsonLd],
      body,
      bodyClass: "route-page",
    })
  );
}

function buildAbout() {
  const credits = [
    { label: "Home, trail library and About header", ...HOME_PHOTO },
    ...ROUTES.map((route) => ({ label: route.cardTitle, ...route.photo })),
    ...ROUTES.flatMap((route) =>
      (GALLERIES[route.id] || []).map((photo, index) => ({
        label: `${route.cardTitle} gallery ${index + 1}`,
        ...photo,
      }))
    ),
  ]
    .map(
      (item) =>
        `<div class="credit-card"><strong>${escapeHtml(item.label)}</strong><span>Photo by <a href="${item.page}" target="_blank" rel="noopener">${escapeHtml(item.author)}</a> · ${escapeHtml(item.source)} · ${escapeHtml(item.license)}</span></div>`
    )
    .join("\n          ");

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About luzhe",
    url: absoluteUrl("/about/"),
    description:
      "How luzhe researches China hiking routes using 2bulu track references, official ticket and access rules, seasonal checks and clear uncertainty.",
    mainEntity: {
      "@type": "Organization",
      name: "luzhe",
      alternateName: "路者",
      url: absoluteUrl("/"),
      logo: absoluteUrl("/assets/img/favicon.svg"),
    },
  };

  const body = `${nav("about")}
<main id="main">
  <section class="page-hero" style="--hero-image:url('${imageUrl(HOME_PHOTO.key)}')">
    <div class="container">
      <p class="eyebrow">About luzhe · 路者</p>
      <h1>China's outdoors,<br>explained for outsiders.</h1>
      <p>We publish route guides that tell you what to book, when to go, what can close and where official information ends.</p>
    </div>
    <a class="hero-credit" href="${HOME_PHOTO.page}" target="_blank" rel="noopener">Photo: ${escapeHtml(HOME_PHOTO.author)} / ${escapeHtml(HOME_PHOTO.source)}</a>
  </section>
  ${breadcrumbHtml([
    { label: "Home", href: "/" },
    { label: "About luzhe" },
  ])}
  <section class="section" id="method">
    <div class="container about-grid">
      <div>
        <p class="eyebrow eyebrow-dark">Our method</p>
        <h2>A guide is only useful if it helps you make a decision.</h2>
        <p>Most China hiking content is either beautiful inspiration with no logistics or a ticket listing with no route context. luzhe sits between the two: a field guide for international hikers who need to understand the trail, the access rules and the risk before they commit.</p>
        <p>Our library now covers ${ROUTES.length} routes across Wave 1 and Wave 2. Each page records a 2bulu track reference, the official ticket and reservation rules, the best season, and the closures most likely to affect a trip.</p>
      </div>
      <div>
        <div class="about-list">
          <div class="about-list-item"><strong>Official sources first</strong><span>Scenic-area and government notices are the primary source for prices, real-name booking, passport handling and closures.</span></div>
          <div class="about-list-item"><strong>2bulu track references</strong><span>Each route records a public 2bulu track or track collection, including when the reference covers a longer or shorter variant.</span></div>
          <div class="about-list-item"><strong>Uncertainty is part of the answer</strong><span>Weather-dependent routes, cableway upgrades and seasonal closures are stated plainly and dated.</span></div>
          <div class="about-list-item"><strong>Corrections are public</strong><span>Found a changed price, a closed trail or a bad link? Open an issue on GitHub and we will re-check the source.</span></div>
          <div class="about-list-item"><strong>No fake reviews or invented field tests</strong><span>We publish only what can be sourced or clearly described as editorial judgment.</span></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section section-sand">
    <div class="container about-grid">
      <div>
        <p class="eyebrow eyebrow-dark">What comes next</p>
        <h2>Routes first. Gear next.</h2>
      </div>
      <div>
        <p>Wave 1 covers Zhangjiajie, the Great Wall, Huangshan, Tiger Leaping Gorge, Tianmen Mountain, Mount Tai, Mount Hua, Yading, Mount Emei, Wugong Mountain, Yubeng and Changbai Mountain. Wave 2 adds Siguniang DaFeng, Changchuanbi, Haba Snow Mountain, Wuyi Mountain, Laojun Mountain, MacLehose Trail, Longji Rice Terraces and Yangshuo.</p>
        <p>Next we will publish China-specific gear reviews: footwear for wet stone steps, packs for multi-day village treks, shells for monsoon weather and the small kit that makes independent travel easier.</p>
        <div class="hero-actions" style="margin-top:26px">
          <a class="btn btn-dark btn-arrow" href="${withBase("/hiking-in-china/")}">Browse the routes</a>
          <a class="btn btn-gold" href="https://github.com/jumpfrog/luzhe.com/issues" target="_blank" rel="noopener">Report a correction</a>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="image-credits">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow eyebrow-dark">Image credits</p>
          <h2>Real places. Real photographers.</h2>
          <p>All destination photographs are used under the Unsplash License or Pixabay Content License and credited to their photographers. Each photo links back to its original source page.</p>
        </div>
      </div>
      <div class="credit-grid">
          ${credits}
      </div>
    </div>
  </section>
</main>
${footer()}`;

  write(
    "about/index.html",
    documentShell({
      title: "About luzhe | How we verify China hiking routes",
      description:
        "How luzhe researches China hiking routes using 2bulu track references, official ticket and access rules, seasonal checks and clear uncertainty.",
      canonical: absoluteUrl("/about/"),
      image: imageUrl(HOME_PHOTO.key),
      jsonLd: [aboutJsonLd],
      body,
      bodyClass: "about-page",
    })
  );
}

function build404() {
  const body = `${nav("")}
<main id="main" class="not-found">
  <div class="container">
    <p class="eyebrow eyebrow-dark" style="justify-content:center">Lost trail</p>
    <h1>404</h1>
    <p>This page does not exist. Head back to the route library and pick a trail that does.</p>
    <a class="btn btn-dark btn-arrow" href="${withBase("/hiking-in-china/")}">Browse all routes</a>
  </div>
</main>
${footer()}`;

  write(
    "404.html",
    documentShell({
      title: "Page not found | luzhe",
      description: "The page you requested could not be found.",
      canonical: absoluteUrl("/404.html"),
      body,
      bodyClass: "not-found-page",
    })
  );
}

function buildSitemap() {
  const urls = [
    { loc: absoluteUrl("/"), priority: "1.0", changefreq: "weekly" },
    { loc: absoluteUrl("/hiking-in-china/"), priority: "0.9", changefreq: "weekly" },
    { loc: absoluteUrl("/destinations/"), priority: "0.9", changefreq: "weekly" },
    { loc: absoluteUrl("/gear/"), priority: "0.8", changefreq: "weekly" },
    { loc: absoluteUrl("/about/"), priority: "0.5", changefreq: "monthly" },
    ...REGIONS.map((region) => ({
      loc: absoluteUrl(regionPath(region)),
      priority: "0.8",
      changefreq: "monthly",
    })),
    ...REGIONS.map((region) => ({
      loc: absoluteUrl(destinationRegionPath(region)),
      priority: "0.8",
      changefreq: "monthly",
    })),
    ...DESTINATIONS.map((destination) => ({
      loc: absoluteUrl(destinationPath(destination)),
      priority: "0.75",
      changefreq: "monthly",
    })),
    ...GEAR_CATEGORIES.map((category) => ({
      loc: absoluteUrl(`/gear/${category.id}/`),
      priority: "0.7",
      changefreq: "monthly",
    })),
    ...ROUTES.map((route) => ({
      loc: absoluteUrl(route.url),
      priority: "0.7",
      changefreq: "monthly",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (item) => `  <url>
    <loc>${escapeHtml(item.loc)}</loc>
    <lastmod>2026-12-30</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  write("sitemap.xml", xml);
  write(
    "robots.txt",
    `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`
  );
}

function buildRedirects() {
  let count = 0;
  const writeRedirect = (from, to, label) => {
    if (!from || from === to) return;
    const target = withBase(to);
    const canonical = absoluteUrl(to);
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting to ${escapeHtml(label)} | luzhe</title>
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta http-equiv="refresh" content="0; url=${escapeHtml(target)}">
  <script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
  <p>This page has moved to <a href="${escapeHtml(target)}">${escapeHtml(label)}</a>.</p>
</body>
</html>
`;
    write(`${from.replace(/^\//, "")}index.html`, html);
    count += 1;
  };
  for (const route of ROUTES) {
    writeRedirect(route.originalUrl, route.url, route.cardTitle);
    writeRedirect(route.interimUrl, route.url, route.cardTitle);
  }
  for (const destination of DESTINATIONS) {
    const interimPath = `/hiking-in-china/${destination.regionSlug}/${destination.id}/`;
    writeRedirect(interimPath, destinationPath(destination), destination.name);
  }
  return count;
}

function buildAssets() {
  const css = fs.readFileSync(path.join(ROOT, "src", "styles.css"), "utf8");
  const js = fs.readFileSync(path.join(ROOT, "src", "site.js"), "utf8");
  write("assets/css/style.css", css);
  write("assets/js/site.js", js);

  write(
    "assets/img/favicon.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#141810"/>
  <circle cx="32" cy="32" r="23" fill="#b18a4f"/>
  <path d="M14 44 28 20l7 11 5-7 12 20H14Z" fill="#141810"/>
  <path d="m24 29 4 7 4-6" fill="none" stroke="#b18a4f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  );

  const imageDir = path.join(ROOT, "assets", "img");
  if (fs.existsSync(imageDir)) {
    for (const file of fs.readdirSync(imageDir)) {
      if (/^hero-.*\.svg$/.test(file)) {
        fs.rmSync(path.join(imageDir, file), { force: true });
      }
    }
  }
}

function main() {
  const drafts = readDrafts();
  const extras = readExtras();
  buildAssets();
  buildHome();
  buildRoutesChannel();
  buildDestinationsChannel();
  buildGearChannel();
  buildAbout();
  build404();
  for (const region of REGIONS) {
    buildRegionPage(region, "routes");
    buildRegionPage(region, "destinations");
  }
  for (const destination of DESTINATIONS) buildDestinationPage(destination);
  for (const category of GEAR_CATEGORIES) buildGearCategoryPage(category);

  for (const route of ROUTES) {
    let markdown = drafts.get(route.num);
    if (!markdown) {
      throw new Error(`Missing draft for route ${route.num}: ${route.cardTitle}`);
    }
    const extra = extras.get(route.num);
    if (extra) {
      markdown = markdown.includes("\n## FAQ\n")
        ? markdown.replace("\n## FAQ\n", `\n${extra}\n\n## FAQ\n`)
        : `${markdown}\n\n${extra}`;
    }
    buildRoutePage(route, markdown);
  }

  const redirectCount = buildRedirects();
  buildSitemap();
  console.log(
    `Built ${ROUTES.length} routes, ${DESTINATIONS.length} destinations and ${REGIONS.length} regions (+${redirectCount} legacy redirects) for ${SITE_URL}`
  );
}

main();
