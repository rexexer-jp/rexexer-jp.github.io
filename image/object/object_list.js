// 物の画像の一覧(M437)。いまは王冠(crown): 目標総魔力に届いたエクサーのアバターの上と、結果の窓の1位のアバターの上に出します。
// 画像は背景を透過した png・webp・gif など。このファイルと同じフォルダに置き、"file" にファイル名を書きます。書かなければ今の絵文字(👑)のままです。
//   h: 大きさ(%)。今の王冠の高さが 100。10〜400
//   x・y: 位置のずれ(px)。右・下が +。-100〜100(書かなければ 0 = 今の王冠と同じ位置。画像の下の端の中央をアバターの頭の上に合わせます)
// 例:
//   KARUDO_OBJECTS({
//     "crown": { "file": "crown.png", "h": 120, "x": 0, "y": -4 }
//   });
// ファイル名は大文字と小文字を区別します(GitHub Pages など)。
KARUDO_OBJECTS({
  crown: {
    file: "crown128x128.png",
    h: 100,
    x: 0,
    y: 10,
  },
  castle: {
    file: "castle.webp",
    h: 80,
    bg: { snow: { file: "castle_snow.webp" } },
  },
  fort: {
    file: "fort.webp",
    bg: { snow: { file: "fort_snow.webp" } },
  },
  shrine: {
    file: "shrine.webp",
    bg: { snow: { file: "shrine_snow.webp" } },
  },
  shop: {
    file: "shop.webp",
    y:-10,
    bg: { snow: { file: "shop_snow.webp" } },
  },
  cathedral: {
    file: "cathedral.webp",
    h: 95,
    bg: { snow: { file: "cathedral_snow.webp" } },
  },
  fortune: {
    file: "fortune.webp",
    bg: { snow: { file: "fortune_snow.webp" } },
  },
  portal: {
    file: "portal.webp",
    h: 90,
    y: -5,
    bg: { snow: { file: "portal_snow.webp" } },
  },
  bridge: {
    file: "bridge.webp",
    bg: { snow: { file: "bridge_snow.webp" } },
  },
  tile_fire: {
    file: "tile_fire.webp",
    //bg: { snow: { file: "tile_fire_snow.webp" } },
  },
  tile_water: {
    file: "tile_water.webp",
    //bg: { snow: { file: "tile_water_snow.webp" } },
  },
  tile_earth: {
    file: "tile_earth.webp",
    //bg: { snow: { file: "tile_earth_snow.webp" } },
  },
  tile_wind: {
    file: "tile_wind.webp",
    //bg: { snow: { file: "tile_wind_snow.webp" } },
  },
  tile_none: {
    file: "tile_none.webp",
    //bg: { snow: { file: "tile_none_snow.webp" } },
  },
  tile_multi: {
    file: "tile_multi.webp",
    //bg: { snow: { file: "tile_multi_snow.webp" } },
  },
  tile_adaptive: {
    file: "tile_adaptive.webp",
    //bg: { snow: { file: "tile_adaptive_snow.webp" } },
  },
});
