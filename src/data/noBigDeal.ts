export type NoBigDealTrack = {
  number: string;
  title: string;
  version: string;
  src: string;
};

export type NoBigDealGalleryItem = {
  id: string;
  category: "ARTWORK" | "GOODS";
  title: string;
  src: string;
  note?: string;
};

export const NO_BIG_DEAL_DATA = {
  artist: "NO BIG DEAL",
  title: "THE WORLD IS WEIRD.",
  fullTitle: "NO BIG DEAL — THE WORLD IS WEIRD.",
  concept: "世界は、思ったより変だ。",
  jacketImage: "/assets/aistudio/______.ai_ol-01_3f9e850f.png",
  tracks: [
    {
      number: "01",
      title: "THE WORLD IS WEIRD.",
      version: "MELODIC ROCK VER.",
      src: "/audio/melodic-rock.mp3",
    },
    {
      number: "02",
      title: "THE WORLD IS WEIRD.",
      version: "LATIN FUNK ROCK VER.",
      src: "/audio/latin-funk-rock.mp3",
    },
  ] as NoBigDealTrack[],
  lyrics: `One-way signs point left and right
Everybody swears they're right
A twisted truth, a perfect lie
Who says we have to fall in line?


Color outside every line
Leave the perfect world behind
正解なんていらない
はみ出した色も悪くない


The world is weird
And so am I
Turn it upside down tonight
We were never born to fit in


Let them laugh, let them stare
Throw your colors in the air
くだらないほど夢中になれ
We're not here to play it safe


Billboards screaming "Be yourself"
Selling dreams right off the shelf
逆さまに世界を眺めたら
退屈さえも色づいていく


No rules, no maps
No perfect answers


常識よりも、好奇心を
完璧よりも、遊び心を
誰かが決めた世界の外へ

What if there's no frame at all?


The world is weird
And so are we
Nothing wrong with being free
We were never meant to be the same


Let the colors break the frame
Let imagination lead the way
歪んだままで描き出せ
We're not here to play it safe


The world is weird
We like it that way
Why not?`,
  // 作品画像・グッズ画像は追加時にここへ登録（未登録の画像は表示しない）
  artworkAndGoods: [] as NoBigDealGalleryItem[],
  credits: [
    "Artist: NO BIG DEAL",
    "Produced by Airi Fukumoto",
    "Art Direction & Design: Airi Fukumoto",
    "2027 / NO BIG DEAL",
  ],
};
