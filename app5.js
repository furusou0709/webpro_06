"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id: 1, code: "JE01", name: "東京駅" },
  { id: 2, code: "JE07", name: "舞浜駅" },
  { id: 3, code: "JE12", name: "新習志野駅" },
  { id: 4, code: "JE13", name: "幕張豊砂駅" },
  { id: 5, code: "JE14", name: "海浜幕張駅" },
  { id: 6, code: "JE05", name: "新浦安駅" },
];

app.get("/keiyo", (req, res) => {
  res.render("db1", { data: station });
});

app.get("/keiyo_add", (req, res) => {
  const newStation = {
    id: Number(req.query.id),
    code: req.query.code,
    name: req.query.name,
  };

  station.push(newStation);
  res.render("db1", { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

const players = [
  {
    id: 1,
    name: "藤原 恭大",
    uniformNumber: "1",
    team: "千葉ロッテマリーンズ",
    position: "外野手",
    year: 2026,
    games: 108,
    average: 0.253,
    hits: 103,
    homeRuns: 8,
    rbi: 40,
    stolenBases: 12
  },
  {
    id: 2,
    name: "西川 史礁",
    uniformNumber: "6",
    team: "千葉ロッテマリーンズ",
    position: "外野手",
    year: 2026,
    games: 136,
    average: 0.290,
    hits: 155,
    homeRuns: 8,
    rbi: 53,
    stolenBases: 2
  },
  {
    id: 3,
    name: "山口 航輝",
    uniformNumber: "51",
    team: "千葉ロッテマリーンズ",
    position: "外野手",
    year: 2026,
    games: 113,
    average: 0.277,
    hits: 114,
    homeRuns: 38,
    rbi: 81,
    stolenBases: 0
  },
  {
    id: 4,
    name: "小川 龍成",
    uniformNumber: "57",
    team: "千葉ロッテマリーンズ",
    position: "内野手",
    year: 2026,
    games: 140,
    average: 0.256,
    hits: 120,
    homeRuns: 2,
    rbi: 23,
    stolenBases: 8
  },
  {
    id: 5,
    name: "佐藤 都志也",
    uniformNumber: "32",
    team: "千葉ロッテマリーンズ",
    position: "捕手",
    year: 2026,
    games: 132,
    average: 0.225,
    hits: 91,
    homeRuns: 18,
    rbi: 57,
    stolenBases: 1
  },
  {
    id: 6,
    name: "ソト",
    uniformNumber: "99",
    team: "千葉ロッテマリーンズ",
    position: "内野手",
    year: 2026,
    games: 115,
    average: 0.221,
    hits: 75,
    homeRuns: 17,
    rbi: 47,
    stolenBases: 0
  },
  {
    id: 7,
    name: "寺地 隆成",
    uniformNumber: "65",
    team: "千葉ロッテマリーンズ",
    position: "捕手",
    year: 2026,
    games: 105,
    average: 0.224,
    hits: 79,
    homeRuns: 5,
    rbi: 30,
    stolenBases: 0
  },
];

let nextPlayerId = 1;
for (const player of players) {
  if (player.id >= nextPlayerId) {
    nextPlayerId = player.id + 1;
  }
}

function getPlayerIndex(id) {
  for (let i = 0; i < players.length; i++) {
    if (String(players[i].id) === id) {
      return i;
    }
  }
  return -1;
}

function getPlayerFormError(body) {
  if (!body || typeof body.uniformNumber !== "string" || body.uniformNumber.trim() === "") {
    return "背番号を入力してください．";
  }

  if (typeof body.name !== "string" || body.name.trim() === "") {
    return "選手名を入力してください．";
  }

  if (typeof body.team !== "string" || body.team.trim() === "") {
    return "所属チームを入力してください．";
  }

  if (typeof body.position !== "string" || body.position.trim() === "") {
    return "守備位置を入力してください．";
  }

  for (const value of [body.hits, body.stolenBases]) {
    if (typeof value !== "string" || value.trim() === "") {
      return "安打数と盗塁数を入力してください．";
    }

    const count = Number(value);
    if (count < 0 || count % 1 !== 0) {
      return "安打数と盗塁数は0以上の整数で入力してください．";
    }
  }

  return "";
}

app.get("/players", (req, res) => {
  res.render("players", { data: players });
});

app.get("/players/create", (req, res) => {
  res.redirect("/public/players_new.html");
});

app.get("/players/:id", (req, res) => {
  const index = getPlayerIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("選手が見つかりません．");
  }

  res.render("players_detail", { data: players[index] });
});

app.post("/players", (req, res) => {
  const error = getPlayerFormError(req.body);
  if (error) {
    return res.status(400).send(error);
  }

  const newPlayer = {
    id: nextPlayerId,
    name: req.body.name.trim(),
    uniformNumber: req.body.uniformNumber.trim(),
    team: req.body.team.trim(),
    position: req.body.position.trim(),
    year: Number(req.body.year),
    games: Number(req.body.games),
    average: Number(req.body.average),
    hits: Number(req.body.hits),
    homeRuns: Number(req.body.homeRuns),
    rbi: Number(req.body.rbi),
    stolenBases: Number(req.body.stolenBases)
  };

  players.push(newPlayer);
  nextPlayerId += 1;

  res.redirect("/players");
});

app.get("/players/edit/:id", (req, res) => {
  const index = getPlayerIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("選手が見つかりません．");
  }

  res.render("players_edit", { data: players[index] });
});

app.post("/players/update/:id", (req, res) => {
  const index = getPlayerIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("選手が見つかりません．");
  }

  const error = getPlayerFormError(req.body);
  if (error) {
    return res.status(400).send(error);
  }

  const player = players[index];
  player.name = req.body.name.trim();
  player.uniformNumber = req.body.uniformNumber.trim();
  player.team = req.body.team.trim();
  player.position = req.body.position.trim();
  player.year = Number(req.body.year);
  player.games = Number(req.body.games);
  player.average = Number(req.body.average);
  player.hits = Number(req.body.hits);
  player.homeRuns = Number(req.body.homeRuns);
  player.rbi = Number(req.body.rbi);
  player.stolenBases = Number(req.body.stolenBases);

  res.redirect("/players");
});

app.get("/players/delete/:id", (req, res) => {
  const index = getPlayerIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("選手が見つかりません．");
  }

  if (req.method === "GET") {
    players.splice(index, 1);
  }

  res.redirect("/players");
});

const yoasobiSongs = [
  {
    id: 1,
    title: "アイドル",
    releaseDate: "2023-04-12",
    album: "THE BOOK 3",
    duration: "3:33",
    originalWork: "45510",
    comment: "アニメ「【推しの子】」のOP曲で，Billboard JAPANにおいて当時史上最速の144週でストリーミング累計10億回再生を突破．"
  },
  {
    id: 2,
    title: "勇者",
    releaseDate: "2023-09-29",
    album: "THE BOOK 3",
    duration: "3:14",
    originalWork: "奏送",
    comment: "アニメ「葬送のフリーレン」のOP曲で，Billboard JAPANにおいてチャートイン15週目でストリーミング累計1億回再生を突破．"
  },
  {
    id: 3,
    title: "夜に駆ける",
    releaseDate: "2019-12-15",
    album: "THE BOOK",
    duration: "4:21",
    originalWork: "タナトスの誘惑",
    comment: "YOASOBIのデビュー曲で，Billboard JAPAN史上初となるストリーミング累計10億回再生を達成．"
  },
  {
    id: 4,
    title: "怪物",
    releaseDate: "2021-01-06",
    album: "THE BOOK 2",
    duration: "3:26",
    originalWork: "自分の胸に自分の耳を押し当てて",
    comment: "アニメ「BEASTARS」第2期のOP曲で，第36回日本ゴールドディスク大賞のダウンロード部門で邦楽の年間最優秀楽曲に選ばれた．"
  },
  {
    id: 5,
    title: "群青",
    releaseDate: "2020-09-01",
    album: "THE BOOK",
    duration: "4:08",
    originalWork: "青を味方に。",
    comment: "ブルボン「アルフォートミニチョコレート」のCM曲で，2021年のNHK紅白歌合戦でも披露された．"
  },
];

let nextSongId = 1;
for (const song of yoasobiSongs) {
  if (song.id >= nextSongId) {
    nextSongId = song.id + 1;
  }
}

function getSongIndex(id) {
  for (let i = 0; i < yoasobiSongs.length; i++) {
    if (String(yoasobiSongs[i].id) === id) {
      return i;
    }
  }
  return -1;
}

function isValidSongForm(body) {
  if (!body) {
    return false;
  }

  const values = [
    body.title, body.releaseDate, body.album,
    body.duration, body.originalWork, body.comment
  ];

  for (const value of values) {
    if (typeof value !== "string") {
      return false;
    }
  }

  return body.title.trim() !== "" && body.releaseDate.trim() !== "";
}

app.get("/yoasobi", (req, res) => {
  res.render("yoasobi", { data: yoasobiSongs });
});

app.get("/yoasobi/create", (req, res) => {
  res.redirect("/public/yoasobi_new.html");
});

app.get("/yoasobi/:id", (req, res) => {
  const index = getSongIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("楽曲が見つかりません．");
  }

  res.render("yoasobi_detail", { data: yoasobiSongs[index] });
});

app.post("/yoasobi", (req, res) => {
  if (!isValidSongForm(req.body)) {
    return res.status(400).send("曲名と発売日を入力してください．");
  }

  const newSong = {
    id: nextSongId,
    title: req.body.title.trim(),
    releaseDate: req.body.releaseDate,
    album: req.body.album,
    duration: req.body.duration,
    originalWork: req.body.originalWork,
    comment: req.body.comment
  };

  yoasobiSongs.push(newSong);
  nextSongId += 1;

  res.redirect("/yoasobi");
});

app.get("/yoasobi/edit/:id", (req, res) => {
  const index = getSongIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("楽曲が見つかりません．");
  }

  res.render("yoasobi_edit", { data: yoasobiSongs[index] });
});

app.post("/yoasobi/update/:id", (req, res) => {
  const index = getSongIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("楽曲が見つかりません．");
  }

  if (!isValidSongForm(req.body)) {
    return res.status(400).send("曲名と発売日を入力してください．");
  }

  const song = yoasobiSongs[index];
  song.title = req.body.title.trim();
  song.releaseDate = req.body.releaseDate;
  song.album = req.body.album;
  song.duration = req.body.duration;
  song.originalWork = req.body.originalWork;
  song.comment = req.body.comment;

  res.redirect("/yoasobi");
});

app.get("/yoasobi/delete/:id", (req, res) => {
  const index = getSongIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("楽曲が見つかりません．");
  }

  if (req.method === "GET") {
    yoasobiSongs.splice(index, 1);
  }

  res.redirect("/yoasobi");
});

const pokemonGames = [
  {
    id: 1,
    title: "ポケットモンスター 赤",
    generation: 1,
    releaseYear: 1996,
    platform: "ゲームボーイ",
    region: "カントー地方",
    starters: "フシギダネ・ヒトカゲ・ゼニガメ",
    features: "通信ケーブルを使って，友達とポケモンを交換できる．",
    coverPokemon: "リザードン"
  },
  {
    id: 2,
    title: "ポケットモンスター 金",
    generation: 2,
    releaseYear: 1999,
    platform: "ゲームボーイ・ゲームボーイカラー",
    region: "ジョウト地方",
    starters: "チコリータ・ヒノアラシ・ワニノコ",
    features: "前作に登場したポケモンの一部に，新しい進化先が加わった．",
    coverPokemon: "ホウオウ"
  },
  {
    id: 3,
    title: "ポケットモンスター ルビー",
    generation: 3,
    releaseYear: 2002,
    platform: "ゲームボーイアドバンス",
    region: "ホウエン地方",
    starters: "キモリ・アチャモ・ミズゴロウ",
    features: "ポケモンの特性と，2匹ずつ出して戦うダブルバトルが登場した．",
    coverPokemon: "グラードン"
  },
  {
    id: 4,
    title: "ポケットモンスター ダイヤモンド",
    generation: 4,
    releaseYear: 2006,
    platform: "ニンテンドーDS",
    region: "シンオウ地方",
    starters: "ナエトル・ヒコザル・ポッチャマ",
    features: "Wi-Fi通信を使って，遠くの人ともポケモンの交換や対戦ができた．",
    coverPokemon: "ディアルガ"
  },
  {
    id: 5,
    title: "ポケットモンスター ブラック",
    generation: 5,
    releaseYear: 2010,
    platform: "ニンテンドーDS",
    region: "イッシュ地方",
    starters: "ツタージャ・ポカブ・ミジュマル",
    features: "現実の1か月ごとに季節が変わり，通れる場所や出会えるポケモンが変化する．",
    coverPokemon: "レシラム"
  },
  {
    id: 6,
    title: "ポケットモンスター X",
    generation: 6,
    releaseYear: 2013,
    platform: "ニンテンドー3DS",
    region: "カロス地方",
    starters: "ハリマロン・フォッコ・ケロマツ",
    features: "一部のポケモンがバトル中に姿や能力を変えるメガシンカが登場した．",
    coverPokemon: "ゼルネアス"
  },
  {
    id: 7,
    title: "ポケットモンスター サン",
    generation: 7,
    releaseYear: 2016,
    platform: "ニンテンドー3DS",
    region: "アローラ地方",
    starters: "モクロー・ニャビー・アシマリ",
    features: "1回のバトルで一度だけ使える強力な技「Zワザ」が登場した．",
    coverPokemon: "ソルガレオ"
  },
  {
    id: 8,
    title: "ポケットモンスター ソード",
    generation: 8,
    releaseYear: 2019,
    platform: "Nintendo Switch",
    region: "ガラル地方",
    starters: "サルノリ・ヒバニー・メッソン",
    features: "特定の場所でポケモンが巨大化するダイマックスが登場した．",
    coverPokemon: "ザシアン"
  },
  {
    id: 9,
    title: "ポケットモンスター スカーレット",
    generation: 9,
    releaseYear: 2022,
    platform: "Nintendo Switch",
    region: "パルデア地方",
    starters: "ニャオハ・ホゲータ・クワッス",
    features: "ポケモンが宝石のように輝き，テラタイプになるテラスタルが登場した．",
    coverPokemon: "コライドン"
  }
];

let nextPokemonId = 1;
for (const game of pokemonGames) {
  if (game.id >= nextPokemonId) {
    nextPokemonId = game.id + 1;
  }
}

function getPokemonIndex(id) {
  for (let i = 0; i < pokemonGames.length; i++) {
    if (String(pokemonGames[i].id) === id) {
      return i;
    }
  }
  return -1;
}

function getPokemonFormError(body) {
  const values = [
    body.title, body.generation, body.releaseYear, body.platform,
    body.region, body.starters, body.features, body.coverPokemon
  ];

  for (const value of values) {
    if (typeof value !== "string") {
      return "入力内容を確認してください．";
    }
  }

  const generation = Number(body.generation);
  const year = Number(body.releaseYear);

  if (generation < 1 || generation % 1 !== 0) {
    return "世代は1以上の整数で入力してください．";
  }

  if (body.title.trim() === "" || body.platform.trim() === "" ||
      year < 1 || year % 1 !== 0) {
    return "作品名・発売年・対応機種を確認してください．";
  }

  return "";
}

app.get("/pokemon", (req, res) => {
  res.render("pokemon", { data: pokemonGames });
});

app.get("/pokemon/create", (req, res) => {
  res.redirect("/public/pokemon_new.html");
});

app.get("/pokemon/:id", (req, res) => {
  const index = getPokemonIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("作品が見つかりません．");
  }

  res.render("pokemon_detail", { data: pokemonGames[index] });
});

app.post("/pokemon", (req, res) => {
  const body = req.body || {};
  const error = getPokemonFormError(body);
  if (error) {
    return res.status(400).send(error);
  }

  const newGame = {
    id: nextPokemonId,
    title: body.title.trim(),
    generation: Number(body.generation),
    releaseYear: Number(body.releaseYear),
    platform: body.platform.trim(),
    region: body.region,
    starters: body.starters,
    features: body.features,
    coverPokemon: body.coverPokemon.trim()
  };

  pokemonGames.push(newGame);
  nextPokemonId += 1;

  res.redirect("/pokemon");
});

app.get("/pokemon/edit/:id", (req, res) => {
  const index = getPokemonIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("作品が見つかりません．");
  }

  res.render("pokemon_edit", { data: pokemonGames[index] });
});

app.post("/pokemon/update/:id", (req, res) => {
  const index = getPokemonIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("作品が見つかりません．");
  }

  const body = req.body || {};
  const error = getPokemonFormError(body);
  if (error) {
    return res.status(400).send(error);
  }

  const game = pokemonGames[index];
  game.title = body.title.trim();
  game.generation = Number(body.generation);
  game.releaseYear = Number(body.releaseYear);
  game.platform = body.platform.trim();
  game.region = body.region;
  game.starters = body.starters;
  game.features = body.features;
  game.coverPokemon = body.coverPokemon.trim();

  res.redirect("/pokemon");
});

app.get("/pokemon/delete/:id", (req, res) => {
  const index = getPokemonIndex(req.params.id);
  if (index === -1) {
    return res.status(404).send("作品が見つかりません．");
  }

  // HEADでのアクセスでは作品を削除しない．
  if (req.method === "GET") {
    pokemonGames.splice(index, 1);
  }

  res.redirect("/pokemon");
});

app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect("/public/keiyo2_new.html");
});

app.get("/keiyo2/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];
  res.render("keiyo2_detail", { id: number, data: detail });
});

app.post("/keiyo2", (req, res) => {
  const id = Math.max(0, ...station2.map(station => station.id)) + 1;

  const newStation = {
    id: id,
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number(req.body.passengers),
    distance: Number(req.body.distance)
  };

  station2.push(newStation);
  res.redirect("/keiyo2");
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];

  res.render("keiyo2_edit", { id: number, data: detail });
});

app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;

  station2[number].code = req.body.code;
  station2[number].name = req.body.name;
  station2[number].change = req.body.change;
  station2[number].passengers = Number(req.body.passengers);
  station2[number].distance = Number(req.body.distance);

  res.redirect("/keiyo2");
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  const hand = req.query.hand;
  const hands = ["グー", "チョキ", "パー"];
  const cpu = hands[Math.floor(Math.random() * hands.length)];

  let win = Number(req.query.win);
  const total = Number(req.query.total) + 1;
  let judgement = "負け";

  if (hand === cpu) {
    judgement = "あいこ";
  } else if (
    (hand === "グー" && cpu === "チョキ") ||
    (hand === "チョキ" && cpu === "パー") ||
    (hand === "パー" && cpu === "グー")
  ) {
    judgement = "勝ち";
    win += 1;
  }

  res.render("janken2", { your: hand, cpu, judgement, win, total });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
