const params = new URLSearchParams(window.location.search);

const project = params.get("project");

// 作品情報
const projects = {
  // ★旅行計画アプリ
  travel: {
    title: "旅行計画アプリ",
    subtitle: "Travel Planning Application",
    name: "旅行計画アプリ",
    scope: "企画・設計・デザイン・コーディング",
    tools: "Figma / React / TypeScript / Firebase / GooglePlaceAPI / GitHub",
    period: "約6カ月",

    siteUrl: "https://tabi-app-8c710.web.app/",
    siteLink: "https://tabi-app-8c710.web.app/",

    // CONCEPT
    concept: {
      title: "これひとつで<br>新しい出会いから計画まで。",
      description1:
        "旅行先を探すとき、情報収集や行きたい場所の整理、スケジュールの作成など、複数のサービスを使い分ける手間があります。",
      description2:
        "そこで、気になるスポットを探して保存し、自分だけの旅行プランを作成できるアプリを制作しました。",
    },

    // FEATURES
    features: [
      {
        icon: "⌕",
        title: "スポット検索",
        description:
          "エリアやカテゴリからスポットを検索し、旅行先で訪れたい場所を見つけられます。",
      },
      {
        icon: "♡",
        title: "お気に入り登録",
        description: "気になったスポットを保存し、あとから一覧で確認できます。",
      },
      {
        icon: "✎",
        title: "旅行プラン作成",
        description:
          "お気に入りのスポットをもとに、自分だけの旅行プランを作成できます。",
      },
    ],
  },

  //★ポートフォリオサイト
  portfolio: {
    title: "ポートフォリオサイト",
    subtitle: "Portfolio Website",
    name: "ポートフォリオサイト",
    scope: "デザイン・コーディング",
    tools: "Figma / HTML / CSS / JavaScript / GitHub",
    period: "約2カ月",

    siteUrl: "https://kubowaka.github.io/Wakana-s-Portfolio/",
    siteLink: "https://kubowaka.github.io/Wakana-s-Portfolio/",

    // CONCEPT
    concept: {
      title: "自分の技術と思いを、<br>心に届くかたちに。",
      description1:
        "これまでに学んできた技術や制作経験を伝えるだけでなく、デザインを通して見た人にワクワクする気持ちを届けたいという想いから、ポートフォリオサイトを制作しました。",
      description2:
        "シンプルで見やすい構成をベースに、色使いや余白、文字の組み合わせによって、訪れた人が自然と興味を持ち、楽しみながら作品を見られるデザインを目指しました。実装する力だけでなく、Webサイトを通して人の気持ちや印象にも働きかけられる制作者でありたい。そんな自分の目指す姿を込めています。",
    },

    // FEATURES
    features: [
      {
        icon: "→",
        title: "直感的に伝わる情報設計",
        description:
          "プロフィールやスキル、制作実績など、知りたい情報にスムーズにたどり着けるよう、情報の配置やページ全体の流れを工夫しました。初めて訪れた人にも、自分の経験や強みが伝わる構成を目指しました。",
      },
      {
        icon: "✎",
        title: "作品ごとの詳細ページ",
        description:
          "作品ごとに制作の背景や目的、概要、主な機能を紹介。完成した画面だけでなく、制作過程や実装した内容まで伝えられるようにしました。",
      },
      {
        icon: "🖌",
        title: "シンプルさとワクワク感を両立したデザイン",
        description:
          "情報の見やすさを大切にしながら、色使いやフォント、余白のバランスを工夫。シンプルでありながら、見ていて楽しく、印象に残るデザインを目指しました。",
      },
    ],
  },

  //★架空イベントサイト(チーム制作)
  event: {
    title: "架空カーイベントサイト(チーム制作)",
    subtitle: "Event Website",
    name: "架空カーイベントサイト(チーム制作)",
    scope: "企画・設計・デザイン・コーディング",
    tools: "Figma / HTML / CSS / JavaScript / GitHub",
    period: "約3カ月",

    siteUrl: "https://beamish-mooncake-f790c0.netlify.app/kids",
    siteLink: "https://beamish-mooncake-f790c0.netlify.app/",

    // CONCEPT
    concept: {
      title: "異なる楽しみ方を、<br>ひとつのイベントに。",
      description1:
        "車好きの方が本格的なカーイベントとして楽しめる一方で、家族連れにも気軽に足を運んでもらえるイベントを目指し、3名のチームで架空のカーイベントサイトを制作しました。",
      description2:
        "企画段階では、イベントのターゲットを車好きの層と家族連れに絞り、それぞれの興味や期待に合わせたサイトの方向性を検討。異なるターゲットに向けて、メインサイトとキッズ向けサブページで世界観を大きく変えたデザインを制作しました。また、3名のメンバーで役割や作業量を分担しながら、それぞれが制作したページのデザインや配色、レイアウトに統一感を持たせることにも注力。個々の制作物をひとつのサイトとして自然につなげられるよう、チームで調整を重ねました。",
    },

    // FEATURES
    features: [
      {
        icon: "✎",
        title: "ターゲットに合わせた2つのデザイン",
        description:
          "車好きの方に向けたスタイリッシュで本格的なメインサイトと、ママや子どもも楽しめる明るく親しみやすいサブページを制作。ターゲットごとにデザインや情報の見せ方を変え、それぞれに合ったイベントの魅力を表現しました。",
      },
      {
        icon: "↝",
        title: "スクロールで高まる期待感",
        description:
          "ページ上部ではイベントの概要や魅力を伝え、スクロールするにつれてイベント内容やスケジュール、会場マップなどを紹介。情報を順番に見せることで、当日をイメージしながら楽しめる構成にしました。",
      },
      {
        icon: "⚙",
        title: "参加をイメージできる情報設計",
        description:
          "イベントの見どころだけでなく、タイムスケジュールや会場マップ、アクセス、FAQなど、来場前に知りたい情報も掲載。イベントへの期待感を高めるだけでなく、実際に参加する際のイメージが湧くサイトを目指しました。",
      },
    ],
  },
};

// 選択された作品を取得
const currentProject = projects[project];

// HTMLに反映
if (currentProject) {
  // 基本情報
  document.getElementById("project-title").textContent = currentProject.title;

  document.getElementById("project-subtitle").textContent =
    currentProject.subtitle;

  document.getElementById("project-name").textContent = currentProject.name;

  document.getElementById("project-scope").textContent = currentProject.scope;

  document.getElementById("project-tools").textContent = currentProject.tools;

  document.getElementById("project-period").textContent = currentProject.period;

  // CONCEPT
  document.getElementById("concept-title").innerHTML =
    currentProject.concept.title;

  document.getElementById("concept-description-1").textContent =
    currentProject.concept.description1;

  document.getElementById("concept-description-2").textContent =
    currentProject.concept.description2;

  // FEATURES
  currentProject.features.forEach((feature, index) => {
    const number = index + 1;

    document.getElementById(`feature-${number}-icon`).textContent =
      feature.icon;

    document.getElementById(`feature-${number}-title`).textContent =
      feature.title;

    document.getElementById(`feature-${number}-description`).textContent =
      feature.description;
  });

  // iframe
  document.getElementById("project-iframe").src = currentProject.siteUrl;
}

// 公開サイトリンク
const projectLink = document.getElementById("project-link");

if (currentProject.siteLink && currentProject.siteLink !== "#") {
  projectLink.href = currentProject.siteLink;
  projectLink.textContent = currentProject.linkText || "公開サイトを見る ↗";
} else {
  projectLink.textContent = "公開準備中";
  projectLink.removeAttribute("href");
  projectLink.removeAttribute("target");
}
