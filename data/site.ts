export const site = {
  name: "cafe てぃーだ",
  nameEn: "CAFE TIIDA",
  area: "OKINAWA / ONNA",
  tagline: "海の近くの、小さな食堂カフェ。",
  postal: "〒904-0401",
  address: "沖縄県国頭郡恩納村瀬良垣1860-3",
  tel: "098-966-2140",
  telHref: "tel:0989662140",
  hours: "8:00 – 17:00（L.O. 16:30）",
  closed: "木曜日",
  seats: "店内 22席 / テラス 8席",
  parking: "店の前に8台（無料）",
  sns: [
    { label: "Instagram", handle: "@cafe_tiida", href: "#" },
    { label: "Facebook", handle: "cafe tiida okinawa", href: "#" },
  ],
};

export type MenuItem = {
  name: string;
  en: string;
  price: number;
  description: string;
  image: string;
  alt: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  en: string;
  note: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "food",
    label: "フード",
    en: "Food",
    note: "11:00 から。島の野菜を中心に、毎朝仕込んでいます。",
    items: [
      {
        name: "ゴーヤーチャンプループレート",
        en: "Goya Champuru Plate",
        price: 1480,
        description:
          "苦味の少ない島ゴーヤを、島豆腐・卵・ポークと炒めて。雑穀ごはんと、その日の小鉢3品を添えて。",
        image: "/images/food-goya.jpg",
        alt: "ゴーヤーチャンプルーと雑穀ごはん、小鉢が並んだプレート",
      },
      {
        name: "タコライス",
        en: "Taco Rice",
        price: 1180,
        description:
          "スパイスを効かせた合いびき肉に、レタス・トマト・チーズ。仕上げに自家製サルサをかけます。",
        image: "/images/food-taco.jpg",
        alt: "レタスとトマト、チーズがのったタコライス",
      },
      {
        name: "沖縄そば",
        en: "Okinawa Soba",
        price: 1050,
        description:
          "豚骨と鰹の澄んだスープに、平打ち麺。もちもちの三枚肉と、かまぼこ、青ねぎを添えて。",
        image: "/images/food-soba.jpg",
        alt: "三枚肉と青ねぎがのった沖縄そばの椀",
      },
      {
        name: "ポークたまごおにぎり",
        en: "Pork & Egg Onigiri",
        price: 480,
        description:
          "厚めのポークとだし巻き卵を、あたたかいごはんで包んで。朝の一杯と一緒にどうぞ。",
        image: "/images/food-onigiri.jpg",
        alt: "海苔で巻いたポークたまごおにぎり",
      },
      {
        name: "ラフテー丼",
        en: "Rafute Bowl",
        price: 1380,
        description:
          "泡盛と黒糖で3時間煮た豚の角煮を、ごはんにのせて。紅しょうがと島らっきょうを添えて。",
        image: "/images/food-rafute.jpg",
        alt: "照りのあるラフテーがのった丼",
      },
      {
        name: "海ぶどうとマグロの丼",
        en: "Sea Grapes & Tuna Bowl",
        price: 1680,
        description:
          "近海のマグロと、ぷちぷちの海ぶどう。わさびと島しょうゆで、さっぱりと。",
        image: "/images/food-seagrapes.jpg",
        alt: "マグロと海ぶどうをのせた白い器の丼",
      },
    ],
  },
  {
    id: "sweets",
    label: "スイーツ",
    en: "Sweets",
    note: "14:00 から、揚げたてをお出しします。コーヒーとのセットは100円引きです。",
    items: [
      {
        name: "揚げたてサーターアンダギー",
        en: "Sata Andagi",
        price: 420,
        description:
          "外はかりっと、中はほろほろ。注文ごとに揚げるので、いつでもあつあつです（3個）。",
        image: "/images/sweet-sata.jpg",
        alt: "皿に盛った揚げたてのサーターアンダギー3個",
      },
      {
        name: "島マンゴーのパフェ",
        en: "Island Mango Parfait",
        price: 1280,
        description:
          "旬のマンゴーをたっぷり。ヨーグルトアイスと、黒糖のクランブルを重ねて。5月〜8月限定。",
        image: "/images/sweet-mango.jpg",
        alt: "マンゴーとアイスを重ねたパフェ",
      },
      {
        name: "紅いもチーズケーキ",
        en: "Purple Sweet Potato Cheesecake",
        price: 580,
        description:
          "紅いもを練り込んだ、ねっとり濃厚なベイクドチーズケーキ。ほんのり塩気を効かせて。",
        image: "/images/sweet-cheese.jpg",
        alt: "紫の紅いもチーズケーキのカット",
      },
    ],
  },
  {
    id: "drinks",
    label: "ドリンク",
    en: "Drinks",
    note: "テイクアウトもできます。海まで歩いて3分。",
    items: [
      {
        name: "シークヮーサーソーダ",
        en: "Shikuwasa Soda",
        price: 620,
        description:
          "収穫したてのシークヮーサーを搾って、炭酸で割りました。甘さは控えめです。",
        image: "/images/drink-shikuwasa.jpg",
        alt: "氷とシークヮーサーを入れたソーダのグラス",
      },
      {
        name: "沖縄コーヒー",
        en: "Okinawa Coffee",
        price: 500,
        description:
          "深煎りの豆を、一杯ずつハンドドリップで。黒糖を添えています。",
        image: "/images/drink-coffee.jpg",
        alt: "白いカップに入ったハンドドリップのコーヒー",
      },
      {
        name: "水出しさんぴん茶",
        en: "Sanpin Tea",
        price: 380,
        description:
          "ジャスミンの香りを、水出しでやわらかく。食事にも合う、すっきりした味です。",
        image: "/images/drink-sanpin.jpg",
        alt: "氷を入れたさんぴん茶のグラス",
      },
      {
        name: "パイナップルスムージー",
        en: "Pineapple Smoothie",
        price: 680,
        description:
          "完熟パイナップルと島バナナを、そのままミックス。豆乳でなめらかに仕上げました。",
        image: "/images/drink-pineapple.jpg",
        alt: "パイナップルを添えたスムージー",
      },
    ],
  },
];

export const reasons = [
  {
    no: "01",
    title: "海まで、歩いて3分。",
    body:
      "窓の向こうは、ずっと海。潮の音を聞きながら、ゆっくり食べられます。テラス席はペットも一緒にどうぞ。",
    image: "/images/hero.jpg",
    alt: "海を望むテラスの席",
  },
  {
    no: "02",
    title: "島の畑から、その日の食卓へ。",
    body:
      "野菜は恩納村と読谷村の農家から、朝いちばんに届きます。メニューは畑の様子で少しずつ変わります。",
    image: "/images/garden.jpg",
    alt: "石垣と植栽のある中庭",
  },
  {
    no: "03",
    title: "8時から、朝ごはん。",
    body:
      "海を見ながらの朝食プレートは、宿の方にも人気です。11時までは、コーヒーのおかわりが無料です。",
    image: "/images/gallery-morning.jpg",
    alt: "窓辺の席に並んだ朝食プレート",
  },
];

export const gallery = [
  { image: "/images/beach.jpg", alt: "店から歩いて3分の白い砂浜と青い海" },
  { image: "/images/interior-1.jpg", alt: "白い壁と木のテーブルの明るい店内" },
  { image: "/images/exterior.jpg", alt: "白い壁と赤い瓦屋根の店の外観" },
  { image: "/images/gallery-table.jpg", alt: "料理が並んだテーブルの俯瞰" },
  { image: "/images/counter-sweets.jpg", alt: "ショーケースに並ぶ揚げたてのサーターアンダギー" },
  { image: "/images/interior-2.jpg", alt: "木のカウンターとラタンの椅子" },
  { image: "/images/detail-cup.jpg", alt: "やちむんのカップと小皿" },
  { image: "/images/gallery-sunset.jpg", alt: "夕暮れのテラスと海の水平線" },
  { image: "/images/hibiscus.jpg", alt: "白い壁の前の赤いハイビスカス" },
];

export const day = [
  {
    time: "8:00",
    title: "朝の海と、朝ごはん。",
    body:
      "まだ人が少ない海を見ながら、焼きたての食パンと島野菜のサラダ。コーヒーはおかわり自由です。",
  },
  {
    time: "11:00",
    title: "ランチの仕込みが終わる頃。",
    body:
      "ゴーヤーや島豆腐が届き、厨房がにぎやかに。テラス席は海風が気持ちいい時間です。",
  },
  {
    time: "14:00",
    title: "揚げたての、おやつ。",
    body:
      "サーターアンダギーを揚げ始めます。さんぴん茶と一緒に、本を読みながらのんびりどうぞ。",
  },
  {
    time: "16:30",
    title: "最後の一杯。",
    body:
      "L.O. は 16:30。夕方の光が海を染める頃、テラスでコーヒーを。日没まで席を空けています。",
  },
];

export const staff = [
  {
    name: "仲宗根 みどり",
    role: "店主 / 料理",
    body:
      "那覇の食堂で10年働いたあと、恩納村に戻ってきました。祖母のゴーヤーチャンプルーを、そのままの味で出しています。",
    image: "/images/staff-1.jpg",
    alt: "エプロン姿で厨房に立つ店主の仲宗根みどり",
  },
  {
    name: "伊波 亮",
    role: "コーヒー / 接客",
    body:
      "県内の焙煎所で修業しました。深煎りの豆を、その日の気温に合わせて挽いています。豆の販売もしています。",
    image: "/images/staff-2.jpg",
    alt: "カウンターに立つスタッフの伊波亮",
  },
];

export const voices = [
  {
    name: "那覇市 / 30代・女性",
    title: "海を見ながら、ひとりランチ。",
    body:
      "窓側の席でゴーヤーチャンプルーを。苦くないので、苦手な友人にも勧められます。食後のサーターアンダギーが最高でした。",
  },
  {
    name: "北谷町 / 40代・家族",
    title: "子どもと朝ごはんに。",
    body:
      "8時から開いているのが助かります。子どもはパイナップルスムージーがお気に入り。テラスでゆっくりできました。",
  },
  {
    name: "東京から / 20代・旅行",
    title: "旅の途中で、いちばん落ち着いた時間。",
    body:
      "観光の合間に寄りました。さんぴん茶と本で1時間。スタッフの方が海のことを教えてくれて、また来たいと思いました。",
  },
];

export const faq = [
  {
    q: "予約はできますか？",
    a: "テラス席のみ、前日までに電話でご予約を承ります。店内は当日の順番制です。6名以上はお電話ください。",
  },
  {
    q: "駐車場はありますか？",
    a: "店の前に8台分の無料駐車場があります。満車のときは、徒歩2分の瀬良垣漁港の駐車場をご利用ください。",
  },
  {
    q: "子ども連れでも大丈夫ですか？",
    a: "はい。キッズチェア2台と、お子さま用の取り分け皿を用意しています。テラス席はベビーカーでも入れます。",
  },
  {
    q: "ベジタリアンやアレルギーの相談はできますか？",
    a: "ゴーヤーチャンプルーは、ポーク抜き・卵抜きに変更できます。小麦・乳・そば粉のアレルギーは、ご来店時にお伝えください。",
  },
  {
    q: "テイクアウトはできますか？",
    a: "ドリンクとサーターアンダギー、おにぎりはテイクアウトできます。海まで歩いて3分なので、浜辺でどうぞ。",
  },
  {
    q: "支払い方法を教えてください。",
    a: "現金、各種クレジットカード、交通系IC、PayPay が使えます。",
  },
];

export const accessNotes = [
  { label: "車", body: "那覇空港から沖縄自動車道経由で約60分。屋嘉ICから国道58号を北上して20分。" },
  { label: "バス", body: "那覇バスターミナルから20番・120番で「瀬良垣」下車、徒歩4分。" },
  { label: "海", body: "瀬良垣ビーチまで徒歩3分。遊泳のあとは、テラスでひと休みできます。" },
];
