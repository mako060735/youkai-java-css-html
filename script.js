const storyMessages = [
  "今日もお疲れ様です",
  "おや…妖怪が取り憑いているようですね",
  "今日起きたこともきっと妖怪のしわざです",
  "少しずつ話しながら、今夜の妖怪を見つけていきましょう"
];

const questions = [
  "今日はどんなことがありましたか？",
  "その出来事には、誰や何が関係していましたか？ たとえば、恋愛、友達、家族、学校、仕事、体調などです。",
  "その中で、いちばんつらかったのはどんなところでしたか？",
  "そのとき強かった気持ちは何に近いですか？ 不安、悲しさ、イライラ、さみしさ、焦り、自己嫌悪など。",
  "今のあなたの気持ちにいちばん近いのはどれですか？ 休みたい、わかってほしい、安心したい、距離を置きたい、少し自信を取り戻したい、など。"
];

const fallbackImage = "https://via.placeholder.com/240x240.png?text=YOKAI";

const yokaiData = [
  {
    name: "既読すりぬけ妖怪 「むしむし」",
    image: "images/kidoku.png",
    description: "返事が来ない時間を長く重く見せる妖怪です。待つ時間に、いらない不安を増やしてきます。",
    message: "返事の早さで、あなたの大切さは決まりません。",
    keywords: ["既読", "未読", "返信", "返事", "LINE", "連絡", "無視", "恋愛", "好きな人"],
    tags: ["恋愛", "不安", "待つ", "さみしさ"]
  },
  {
    name: "ことば深読み妖怪 「みよみん」",
    image: "images/fukayomi.png",
    description: "相手の短い言葉や態度を、悪い意味に変換してしまう妖怪です。",
    message: "心が敏感になり、意味を重たく受け取りやすかったのですね。",
    keywords: ["そっけない", "冷たい", "嫌われた", "深読み", "脈なし", "恋愛", "好き"],
    tags: ["恋愛", "不安", "自己否定", "さみしさ"]
  },
  {
    name: "片想いもやもや妖怪 「こいこーい」",
    image: "images/kataomoi.png",
    description: "言えない気持ちを胸の中でふくらませ、苦しさに変える妖怪です。",
    message: "気持ちが揺れるのは、それだけ大事だったからです。",
    keywords: ["片想い", "告白", "好き", "会いたい", "恋"],
    tags: ["恋愛", "さみしさ", "不安"]
  },
  {
    name: "ことば刺し妖怪 「ちっく」",
    image: "images/kotoba.png",
    description: "人の言葉を何倍も痛く感じさせる妖怪です。何気ない一言まで刺さる日にします。",
    message: "あなたが弱いのではなく、今日は刺さりやすい日だったのかもしれません。",
    keywords: ["悪口", "嫌味", "傷ついた", "言い方", "きつい", "上司", "先輩", "同僚", "友達"],
    tags: ["人間関係", "悲しさ", "イライラ", "自己否定"]
  },
  {
    name: "気つかいすぎ妖怪 「ドーゾドーゾ」",
    image: "images/kitsukai.png",
    description: "空気を読みすぎて、自分の気持ちを後回しにさせる妖怪です。",
    message: "ちゃんと気をつかえたことと、疲れたことは両方ほんとうです。",
    keywords: ["空気", "気をつかう", "合わせる", "疲れる", "人間関係", "バイト", "会社"],
    tags: ["人間関係", "疲れ", "我慢", "仕事"]
  },
  {
    name: "評価こわがり妖怪 「ミルナーン」",
    image: "images/hyouka.png",
    description: "失敗や評価への不安を大きく見せる妖怪です。",
    message: "こわさがある中で今日をやっただけでも十分です。",
    keywords: ["評価", "怒られる", "ミス", "失敗", "仕事", "学校", "不安", "上司"],
    tags: ["仕事", "学校", "不安", "焦り"]
  },
  {
    name: "やる気ちらし妖怪 「だるりん」",
    image: "images/yaruki.png",
    description: "やる気や集中力を散らして、やりたいのに進めなくする妖怪です。",
    message: "全部やれなくても、少し進めば今日は十分です。",
    keywords: ["やる気", "課題", "勉強", "集中", "宿題", "テスト", "レポート"],
    tags: ["学校", "仕事", "焦り", "疲れ"]
  },
  {
    name: "しめきり追いこみ妖怪 「シメキリゲンシュ」",
    image: "images/shimekiri.png",
    description: "締切が近づくほど体を固めて、焦りだけを大きくする妖怪です。",
    message: "今夜は全部ではなく、一つだけでも十分意味があります。",
    keywords: ["締切", "しめきり", "締め切り", "期限", "提出", "納期", "間に合わない"],
    tags: ["学校", "仕事", "焦り", "不安"]
  },
  {
    name: "家しずみ妖怪 「ズーント」",
    image: "images/kazoku.png",
    description: "家の空気を重くして、心をしずませる妖怪です。",
    message: "家で疲れるのは、あなたが悪いからではありません。",
    keywords: ["家族", "家", "親", "兄弟", "姉妹", "実家", "家庭"],
    tags: ["家族", "悲しさ", "我慢", "疲れ"]
  },
  {
    name: "期待のせ妖怪 「ドスゴイヤツ」",
    image: "images/kitai.png",
    description: "周りの期待を必要以上に重く感じさせる妖怪です。",
    message: "全部背負わなくて大丈夫です。",
    keywords: ["期待", "プレッシャー", "応えなきゃ", "ちゃんとしなきゃ", "親"],
    tags: ["家族", "学校", "仕事", "焦り", "自己否定"]
  },
  {
    name: "わかってもらえない妖怪 「ワカラナーイ」",
    image: "images/wakatte.png",
    description: "伝わらない苦しさを何度も思い出させる妖怪です。",
    message: "伝わらなかったことと、あなたの大切さは別です。",
    keywords: ["わかってもらえない", "伝わらない", "聞いてもらえない", "否定された"],
    tags: ["家族", "人間関係", "悲しさ", "さみしさ"]
  },
  {
    name: "へとへと吸い妖怪 「ヒロウ」",
    image: "images/hetoheto.png",
    description: "体力や気力を少しずつ吸い取ってしまう妖怪です。",
    message: "今日は休むことも、ちゃんと必要なことです。",
    keywords: ["疲れた", "しんどい", "だるい", "眠い", "気力", "体力", "動けない"],
    tags: ["体調", "疲れ", "休みたい"]
  },
  {
    name: "痛みゆらし妖怪 「イタイヨーウイカイヨーウ」",
    image: "images/itami.png",
    description: "痛みや不調だけでなく、それにまつわる不安まで揺らして大きくする妖怪です。",
    message: "しんどさを小さく見なくて大丈夫です。",
    keywords: ["痛い", "頭痛", "腹痛", "持病", "体調", "不調", "つらい"],
    tags: ["体調", "不安", "疲れ"]
  },
  {
    name: "先まわり不安妖怪 「ツモロドーシヨウ」",
    image: "images/sakimawari.png",
    description: "まだ起きていない未来まで先に心配させる妖怪です。",
    message: "今夜は、今日のぶんだけ考えれば大丈夫です。",
    keywords: ["不安", "心配", "こわい", "先のこと", "またなる", "眠れない"],
    tags: ["不安", "未来", "体調", "恋愛", "仕事"]
  },
  {
    name: "ぐるぐる思考妖怪 「エンドレース」",
    image: "images/fuan.png",
    description: "同じ悩みを頭の中で何度も回し続けさせる妖怪です。",
    message: "今すぐ全部の答えを出さなくても大丈夫です。",
    keywords: ["考えすぎ", "後悔", "ずっと考え", "止まらない", "モヤモヤ","もやもや"],
    tags: ["不安", "自己否定", "悲しさ"]
  },
  {
    name: "くらべさせ妖怪 「ヒッカクン」",
    image: "images/kurabe.png",
    description: "人と自分を比べさせて、自信を小さくしてしまう妖怪です。",
    message: "あなたにはあなたの速さがあります。",
    keywords: ["比べ", "比較", "負け", "自分だけ", "みんなできてる", "劣ってる"],
    tags: ["自己否定", "学校", "仕事", "焦り"]
  },
  {
    name: "自分せめ妖怪 「カモカモ」",
    image: "images/jibunseme.png",
    description: "なんでも自分のせいに見せてしまう妖怪です。必要以上に責任を背負わせます。",
    message: "全部を自分のせいにしなくて大丈夫です。",
    keywords: ["自分が悪い", "自分のせい", "私がだめ", "責める", "情けない", "消えたい"],
    tags: ["自己否定", "悲しさ", "不安"]
  },
  {
    name: "もやもや隠れ妖怪 「キリミタイ」",
    image: "images/moyamoya.png",
    description: "理由がはっきりしない疲れや苦しさの奥にひそむ妖怪です。",
    message: "うまく言葉にできない日があっても大丈夫です。",
    keywords: ["もやもや","なんか変","心に残","わからない"],
    tags: ["その他"]
  }
];

const tagHints = {
  "恋愛": ["恋愛", "好き", "彼氏", "彼女", "片想い", "元彼", "元カノ", "返信", "既読"],
  "人間関係": ["友達", "人間関係", "先輩", "後輩", "同僚", "クラス", "空気", "嫌味"],
  "仕事": ["仕事", "会社", "上司", "バイト", "勤務", "職場", "評価", "納期"],
  "学校": ["学校", "授業", "課題", "宿題", "テスト", "勉強", "レポート", "先生"],
  "家族": ["家族", "親", "母", "父", "兄弟", "姉妹", "実家", "家庭"],
  "体調": ["体調", "持病", "痛い", "頭痛", "腹痛", "しんどい", "眠い", "不調"],
  "不安": ["不安", "心配", "こわい", "眠れない", "先のこと"],
  "悲しさ": ["悲しい", "つらい", "泣きたい", "しんどい", "傷ついた"],
  "イライラ": ["イライラ", "むかつく", "腹立つ", "怒り", "いらつく"],
  "さみしさ": ["さみしい", "寂しい", "ひとり", "孤独", "会いたい"],
  "焦り": ["焦る", "間に合わない", "急がなきゃ", "やばい", "プレッシャー"],
  "自己否定": ["自分が悪い", "私が悪い", "だめ", "価値がない", "情けない"],
  "休みたい": ["休みたい", "寝たい", "消耗", "疲れた", "限界"],
  "わかってほしい": ["わかってほしい", "伝わってほしい", "聞いてほしい"],
  "安心したい": ["安心したい", "落ち着きたい", "大丈夫と言ってほしい"],
  "距離を置きたい": ["離れたい", "距離を置きたい", "関わりたくない"],
  "自信を取り戻したい": ["自信がほしい", "認められたい", "自信を取り戻したい"]
};

let storyIndex = 0;
let answers = [];
let step = 0;
let scoreBoard = {};

const storyScreen = document.getElementById("story-screen");
const chatScreen = document.getElementById("chat-screen");
const resultScreen = document.getElementById("result-screen");

const storyText = document.getElementById("story-text");
const nextBtn = document.getElementById("next-btn");

const chatLog = document.getElementById("chat-log");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

const yokaiName = document.getElementById("yokai-name");
const yokaiImage = document.getElementById("yokai-image");
const yokaiDescription = document.getElementById("yokai-description");
const yokaiMessage = document.getElementById("yokai-message");
const restartBtn = document.getElementById("restart-btn");

nextBtn.addEventListener("click", handleNextStory);
sendBtn.addEventListener("click", handleSendMessage);
restartBtn.addEventListener("click", resetApp);

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    handleSendMessage();
  }
});

function handleNextStory() {
  storyIndex += 1;

  if (storyIndex < storyMessages.length) {
    storyText.textContent = storyMessages[storyIndex];
    return;
  }

  storyScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");
  addBotMessage(questions[0]);
}

function handleSendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addUserMessage(text);
  answers.push(text);
  updateScores(text, step);
  userInput.value = "";

  const response = makeFollowupResponse(text, step);
  step += 1;

  if (step < questions.length) {
    setTimeout(() => {
      addBotMessage(response);
      setTimeout(() => {
        addBotMessage(questions[step]);
      }, 500);
    }, 350);
  } else {
    setTimeout(() => {
      addBotMessage(response);
      setTimeout(() => {
        addBotMessage("ここまで聞けたので、今夜いちばん近かった妖怪を見てみます。");
        setTimeout(() => {
          diagnose();
        }, 700);
      }, 500);
    }, 350);
  }
}

function makeFollowupResponse(text, currentStep) {
  const lower = text.toLowerCase();

  if (currentStep === 0) {
    if (containsAny(lower, ["疲れ", "しんど", "だる", "眠"])) {
      return "それはかなり消耗する一日でしたね。";
    }
    if (containsAny(lower, ["返信", "既読", "未読", "line", "好き"])) {
      return "待つ時間が長く感じるような出来事だったんですね。";
    }
    if (containsAny(lower, ["上司", "仕事", "会社", "学校", "課題"])) {
      return "ちゃんと気を張らないといけない場面だったのですね。";
    }
    return "話してくれてありがとうございます。少しずつ輪郭が見えてきました。";
  }

  if (currentStep === 1) {
    if (containsAny(lower, ["家族", "親", "母", "父"])) {
      return "近い相手だからこそ、重たく残る感じがあったのかもしれませんね。";
    }
    if (containsAny(lower, ["彼", "彼女", "好き", "恋愛"])) {
      return "気持ちが大きい相手だと、ちょっとしたことでも揺れやすいですよね。";
    }
    if (containsAny(lower, ["上司", "先輩", "同僚", "先生"])) {
      return "立場の差がある相手だと、余計にしんどさが強くなりやすいですね。";
    }
    return "関係していた相手や場面も、かなり大事な手がかりになりそうです。";
  }

  if (currentStep === 2) {
    if (containsAny(lower, ["否定", "傷つ", "きつ", "責め"])) {
      return "言葉や反応が心に残った感じが強かったんですね。";
    }
    if (containsAny(lower, ["無視", "返事", "既読"])) {
      return "はっきりしないまま待つ感じが、かなりつらかったのかもしれません。";
    }
    if (containsAny(lower, ["間に合わ", "焦", "プレッシャー"])) {
      return "追われている感じが、心を休ませにくくしていたんですね。";
    }
    return "その『何がいちばんつらかったか』は、かなり大きなヒントです。";
  }

  if (currentStep === 3) {
    if (containsAny(lower, ["不安", "心配", "こわ"])) {
      return "不安がかなり前に出ていた夜だったんですね。";
    }
    if (containsAny(lower, ["悲しい", "泣", "傷つ"])) {
      return "悲しさが強く残っている感じが伝わってきます。";
    }
    if (containsAny(lower, ["イライラ", "むかつ", "腹立"])) {
      return "我慢しながら怒りも抱えていたのかもしれませんね。";
    }
    if (containsAny(lower, ["自分が悪い", "だめ", "情けない"])) {
      return "しんどさに加えて、自分を責める気持ちも出ていたんですね。";
    }
    return "気持ちの種類が見えてくると、妖怪の正体もかなり近づきます。";
  }

  return "ありがとうございます。今の願い方にも、その妖怪らしさが出ています。";
}

function updateScores(text, stepIndex) {
  const normalized = text.toLowerCase();

  for (const yokai of yokaiData) {
    if (!scoreBoard[yokai.name]) {
      scoreBoard[yokai.name] = 0;
    }

    for (const keyword of yokai.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        scoreBoard[yokai.name] += 3;
      }
    }

    for (const tag of yokai.tags) {
      const hints = tagHints[tag] || [];
      for (const hint of hints) {
        if (normalized.includes(hint.toLowerCase())) {
          scoreBoard[yokai.name] += 2;
        }
      }
    }

    if (stepIndex === 1 && containsTagHint(normalized, "恋愛") && yokai.tags.includes("恋愛")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 1 && containsTagHint(normalized, "家族") && yokai.tags.includes("家族")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 1 && containsTagHint(normalized, "仕事") && yokai.tags.includes("仕事")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 1 && containsTagHint(normalized, "学校") && yokai.tags.includes("学校")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 1 && containsTagHint(normalized, "体調") && yokai.tags.includes("体調")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 3 && containsTagHint(normalized, "自己否定") && yokai.tags.includes("自己否定")) {
      scoreBoard[yokai.name] += 4;
    }

    if (stepIndex === 3 && containsTagHint(normalized, "不安") && yokai.tags.includes("不安")) {
      scoreBoard[yokai.name] += 4;
    }

    if (stepIndex === 3 && containsTagHint(normalized, "焦り") && yokai.tags.includes("焦り")) {
      scoreBoard[yokai.name] += 4;
    }

    if (stepIndex === 4 && containsTagHint(normalized, "休みたい") && yokai.tags.includes("休みたい")) {
      scoreBoard[yokai.name] += 4;
    }

    if (stepIndex === 4 && containsTagHint(normalized, "わかってほしい") && yokai.tags.includes("人間関係")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 4 && containsTagHint(normalized, "安心したい") && yokai.tags.includes("不安")) {
      scoreBoard[yokai.name] += 3;
    }

    if (stepIndex === 4 && containsTagHint(normalized, "自信を取り戻したい") && yokai.tags.includes("自己否定")) {
      scoreBoard[yokai.name] += 3;
    }
  }
}

function containsTagHint(text, tagName) {
  const hints = tagHints[tagName] || [];
  return hints.some((hint) => text.includes(hint.toLowerCase()));
}

function containsAny(text, words) {
  return words.some((word) => text.includes(word));
}

function diagnose() {
  const result = findBestYokai();

  chatScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  yokaiName.textContent = result.name;
  yokaiDescription.textContent = result.description;
  yokaiMessage.innerHTML =
    `${escapeHtml(result.message)}<br><br>` +
    `今夜つらかったことは、あなたのせいというより、<strong>${escapeHtml(result.name)}</strong> が強く出ていたのかもしれません。`;

  setResultImage(result.image, result.name);
}

function findBestYokai() {
  let bestYokai = yokaiData[yokaiData.length - 1];
  let bestScore = -1;

  for (const yokai of yokaiData) {
    const score = scoreBoard[yokai.name] || 0;
    if (score > bestScore) {
      bestScore = score;
      bestYokai = yokai;
    }
  }

  return bestYokai;
}

function setResultImage(src, name) {
  yokaiImage.onerror = () => {
    yokaiImage.onerror = null;
    yokaiImage.src = fallbackImage;
  };

  yokaiImage.src = src || fallbackImage;
  yokaiImage.alt = `${name} の画像`;
}

function addUserMessage(text) {
  const div = document.createElement("div");
  div.className = "chat-message user";
  div.innerHTML = `<strong>あなた</strong><br>${escapeHtml(text)}`;
  chatLog.appendChild(div);
  scrollChatToBottom();
}

function addBotMessage(text) {
  const div = document.createElement("div");
  div.className = "chat-message bot";
  div.innerHTML = `<strong>案内役</strong><br>${escapeHtml(text)}`;
  chatLog.appendChild(div);
  scrollChatToBottom();
}

function scrollChatToBottom() {
  chatLog.scrollTop = chatLog.scrollHeight;
}

function resetApp() {
  storyIndex = 0;
  answers = [];
  step = 0;
  scoreBoard = {};

  chatLog.innerHTML = "";
  resultScreen.classList.add("hidden");
  chatScreen.classList.add("hidden");
  storyScreen.classList.remove("hidden");

  storyText.textContent = storyMessages[0];
  userInput.value = "";
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}