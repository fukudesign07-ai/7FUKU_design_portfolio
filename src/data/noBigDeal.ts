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
  jacketImage: "/assets/aistudio/______-01_af63ae05.png",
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
  // 正式な歌詞は後から追加するため未入力の状態
  lyrics: "",
  // 作品画像・グッズ画像は追加時にここへ登録（未登録の画像は表示しない）
  artworkAndGoods: [] as NoBigDealGalleryItem[],
  credits: [
    "Artist: NO BIG DEAL",
    "Produced by Airi Fukumoto",
    "Art Direction & Design: Airi Fukumoto",
    "2027 / NO BIG DEAL",
  ],
};
