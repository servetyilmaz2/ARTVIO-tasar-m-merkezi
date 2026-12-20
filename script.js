const positiveWords = [
  "iyi", "güzel", "harika", "mükemmel", "muhteşem", "şahane", "efsane", "kusursuz", "olağanüstü",
  "başarılı", "kaliteli", "müthiş", "süper",
  "memnun", "beğen", "bayıl", "sev", "öner", "tavsiye", "teşekkür", "minnettar", "mutlu", "keyifli",
  "faydalı", "yararlı", "hızlı", "kolay", "pratik", "güvenilir", "samimi", "ilgili", "nazik", "dostça",
  "uygun", "ucuz", "değer", "verimli", "etkili", "rahat", "konforlu", "parlak", "muhteşem", "favori",
  "çözüldü", "çözüm", "özenli", "güler yüzlü", "şiddetle öner", "çok iyi", "çok güzel", "çok memnun",
  "excellent", "great", "good", "amazing", "awesome", "wonderful", "fantastic", "perfect", "love",
  "like", "happy", "pleased", "satisfied", "recommend", "beautiful", "best", "brilliant", "helpful",
  "friendly", "fast", "easy", "reliable", "quality", "thank", "thanks", "delightful", "outstanding",
  "superb", "enjoy", "valuable", "worthwhile", "impressive", "smooth", "efficient", "positive",
  "bueno", "buena", "excelente", "genial", "increíble", "increible", "perfecto", "perfecta", "encanta",
  "feliz", "recomiendo", "gracias", "estupendo", "fantástico", "fantastico", "magnífico", "magnifico",
  "bon", "bonne", "excellent", "excellente", "génial", "genial", "super", "parfait", "parfaite",
  "adorer", "aime", "content", "contente", "satisfait", "satisfaite", "merci", "recommande", "formidable",
  "gut", "gute", "guter", "ausgezeichnet", "wunderbar", "toll", "perfekt", "liebe", "zufrieden",
  "glücklich", "glucklich", "empfehle", "danke", "freundlich", "fantastisch", "hervorragend",
  "buono", "buona", "ottimo", "ottima", "fantastico", "perfetto", "perfetta", "adoro", "amo",
  "felice", "soddisfatto", "soddisfatta", "consiglio", "grazie", "bellissimo", "meraviglioso",
  "bom", "boa", "ótimo", "otimo", "ótima", "otima", "maravilhoso", "perfeito", "adoro", "feliz",
  "recomendo", "obrigado", "obrigada", "excelente",
  "رائع", "رائعة", "ممتاز", "ممتازة", "جيد", "جيدة", "جميل", "جميلة", "أحب", "احب", "شكرا", "سعيد", "سعيدة", "مذهل"
];
const negativeWords = [
  "kötü", "berbat", "rezalet", "iğrenç", "fena", "vasat", "başarısız", "kalitesiz", "bozuk", "kırık",
  "yavaş", "hatalı", "sorun", "problem", "şikayet", "pişman", "yetersiz", "eksik", "zor", "pahalı",
  "kaba", "kızgın", "üzgün", "hayal kırıklığı", "hayal kırıklığına uğra", "memnun değil", "beğenme",
  "tavsiye etme", "çalışmıyor", "işe yaramıyor", "geç kaldı", "geç geldi", "iade", "iptal", "korkunç",
  "kullanışsız", "rahatsız", "güvenilmez", "ilgisiz", "saygısız", "sinir bozucu", "boşa", "asla",
  "terrible", "awful", "bad", "worst", "hate", "dislike", "disappointed", "disappointing", "poor",
  "horrible", "useless", "broken", "slow", "buggy", "annoying", "frustrating", "angry", "sad",
  "unhappy", "unfortunately", "regret", "problem", "issue", "faulty", "waste", "expensive", "rude",
  "unreliable", "unhelpful", "never", "refund", "cancel", "fail", "failure", "defective", "negative",
  "malo", "mala", "terrible", "horrible", "odio", "odiar", "decepcionado", "decepcionada", "pésimo",
  "pesimo", "peor", "triste", "enojado", "enojada", "problema", "lento", "lenta", "inútil", "inutil",
  "cher", "chère", "cher", "mauvais", "mauvaise", "horrible", "déteste", "deteste", "déçu", "decu",
  "déçue", "deçue", "décevant", "decevant", "pire", "triste", "problème", "probleme", "lent", "lente",
  "schlecht", "schlimm", "schrecklich", "furchtbar", "hasse", "enttäuscht", "enttauscht", "traurig",
  "teuer", "kaputt", "langsam", "problem", "fehler", "unbrauchbar", "ärgerlich", "argerlich",
  "cattivo", "cattiva", "pessimo", "pessima", "orribile", "odio", "deluso", "delusa", "peggiore",
  "triste", "problema", "lento", "lenta", "inutile", "costoso", "costosa", "rotto", "rotta",
  "ruim", "péssimo", "pessimo", "horrível", "horrivel", "odeio", "decepcionado", "decepcionada",
  "triste", "problema", "lento", "lenta", "inútil", "inutil", "caro", "cara", "quebrado", "quebrada",
  "سيء", "سيئة", "سيئ", "فظيع", "فظيعة", "أكره", "اكره", "بطيء", "بطيئة", "مشكلة", "مشاكل", "مخيب", "محبط", "غالي"
];
const negations = [
  "değil", "degil", "yok", "hiç", "hic", "asla", "olmadı", "olmadi", "istemiyorum", "etmem", "değilim",
  "not", "no", "never", "neither", "nunca", "jamás", "jamas", "sin", "pas", "ne", "nicht", "kein",
  "keine", "nie", "non", "mai", "não", "nao", "nunca", "لا", "ليس", "ليست", "لم", "لن", "ما"
];
const intensifiers = ["çok", "cok", "aşırı", "asiri", "son derece", "gerçekten", "gercekten", "oldukça", "oldukca", "really", "very", "so", "extremely", "super", "muy", "bastante", "très", "tres", "sehr", "molto", "muito"];
const negationBridges = ["is", "are", "was", "were", "be", "es", "esta", "está", "est", "de", "do", "does"];
const contrastWords = ["but", "however", "yet", "aunque", "pero", "mais", "aber", "ma", "mas"];
const sentimentRoots = new Set([...positiveWords, ...negativeWords].flatMap((phrase) => normalizeText(phrase).split(" ")));
const positiveEmojis = /[😍🥰😘❤♥💕💖💗💓💞💝😊☺️😃😄😁😆🤩👍👏🙌✨🌟💯✅]/gu;
const negativeEmojis = /[😡😠🤬😞😔😢😭😣😖😤👎💔😒🙁☹️🤮💩❌]/gu;

const form = document.querySelector("#analysis-form");
const input = document.querySelector("#comment-input");
const charCount = document.querySelector("#char-count");
const result = document.querySelector("#analysis-result");
const mentionGrid = document.querySelector("#mention-grid");
const filter = document.querySelector("#sentiment-filter");
const platformFilter = document.querySelector("#platform-filter");
const commentSearch = document.querySelector("#comment-search");
const tableBody = document.querySelector("#comments-table-body");
const tableWrap = document.querySelector("#comments-table-wrap");
const mentionsSection = document.querySelector("#mentions");
const periodSelect = document.querySelector("#period-select");
const dialog = document.querySelector("#app-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
const profileButton = document.querySelector("#profile-button");
const profileMenu = document.querySelector("#profile-menu");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
let toastTimer;
let activeStatFilter = null;
let sortState = { key: "time", direction: -1 };
let liveCount = 0;
let livePositiveCount = 0;
const livePlatformCounts = {};
let liveTimer;
let livePaused = false;
let autoReplyEnabled = readLocalData("datavex-auto-reply", false) === true;
let aiConfigured = false;

const periodData = {
  "2m": {
    total: 1923, positive: 68, pending: 24, today: 12, totalTrend: 12.8, positiveTrend: 4.2,
    sources: [48, 63, 61, 34, 32, 91, 62, 75, 75],
    evolution: [210, 360, 310, 560, 420, 190, 340, 480],
    labels: ["20 Eki", "3 Kas", "17 Kas", "1 Ara", "15 Ara"], evolutionTrend: 13.6
  },
  "30d": {
    total: 870, positive: 65, pending: 11, today: 5, totalTrend: 8.3, positiveTrend: 2.1,
    sources: [42, 59, 55, 37, 29, 83, 58, 69, 72],
    evolution: [90, 130, 110, 180, 145, 85, 140, 190],
    labels: ["21 Kas", "28 Kas", "5 Ara", "12 Ara", "19 Ara"], evolutionTrend: 8.3
  },
  "7d": {
    total: 214, positive: 72, pending: 6, today: 3, totalTrend: 18.2, positiveTrend: 6.7,
    sources: [35, 52, 48, 29, 25, 77, 51, 65, 70],
    evolution: [18, 30, 25, 42, 34, 22, 38, 45],
    labels: ["14 Ara", "15 Ara", "16 Ara", "17 Ara", "20 Ara"], evolutionTrend: 18.2
  }
};

const extraDemoComments = [
  { id: "demo-9", author: "Jamie Lee", time: "4 gün önce", platform: "Instagram", sentiment: "positive", pending: true, text: "Siparişim çok hızlı geldi, paketlemesi de özenliydi. Teşekkürler!" },
  { id: "demo-10", author: "Alex Morgan", time: "4 gün önce", platform: "X", sentiment: "negative", pending: true, text: "Uygulamaya giriş yaparken sürekli hata alıyorum. Lütfen bu sorunu çözün." },
  { id: "demo-11", author: "Taylor Kim", time: "5 gün önce", platform: "Facebook", sentiment: "neutral", pending: false, text: "Yeni kampanyanın ne zaman başlayacağını öğrenebilir miyiz?" },
  { id: "demo-12", author: "Jordan Smith", time: "5 gün önce", platform: "LinkedIn", sentiment: "positive", pending: false, text: "Destek ekibi çok ilgiliydi, sorunum hemen çözüldü." }
];

input.addEventListener("input", () => {
  charCount.textContent = `${input.value.length} / 1000`;
});

document.querySelectorAll("[data-chart-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const data = periodData[periodSelect.value];
    const rows = button.dataset.chartDetail === "sources"
      ? [...document.querySelectorAll(".bar-item")].map((item, index) => [item.dataset.platform, `${data.sources[index]}%`])
      : data.evolution.map((value, index) => [`Dönem ${index + 1}`, value]);
    const table = document.createElement("table");
    table.className = "detail-data-table";
    const heading = button.dataset.chartDetail === "sources" ? ["Platform", "Gösterge"] : ["Dönem", "Yorum sayısı"];
    table.innerHTML = `<thead><tr><th>${heading[0]}</th><th>${heading[1]}</th></tr></thead><tbody></tbody>`;
    const body = table.querySelector("tbody");
    rows.forEach(([first, second]) => {
      const row = body.insertRow();
      row.insertCell().textContent = first;
      row.insertCell().textContent = String(second);
    });
    const content = document.createElement("div");
    content.append(table);
    openDialog(button.dataset.chartDetail === "sources" ? "Platform dağılımı" : "Yorum eğilimi verileri", content);
  });
});

function classifyComment(comment) {
  const normalized = normalizeText(comment);
  const words = normalized.split(/\s+/).filter(Boolean);
  let positive = 0;
  let negative = 0;
  const matches = [];
  const claimedTokens = new Set();
  const sentimentPhrases = [...new Map(
    [...positiveWords.map((phrase) => ({ phrase, sentiment: 1 })), ...negativeWords.map((phrase) => ({ phrase, sentiment: -1 }))]
      .map((entry) => [normalizeText(entry.phrase), entry])
  ).values()];

  sentimentPhrases
    .sort((a, b) => b.phrase.length - a.phrase.length)
    .forEach(({ phrase, sentiment }) => {
      const normalizedPhrase = normalizeText(phrase);
      const tokens = normalizedPhrase.split(" ");
      for (let index = 0; index <= words.length - tokens.length; index += 1) {
        if (tokens.some((token, offset) => claimedTokens.has(index + offset))) continue;
        const candidate = words.slice(index, index + tokens.length);
        const matchesPhrase = tokens.every((token, offset) => {
          const word = candidate[offset];
          return word === token || (token.length > 4 && word.startsWith(token) && word.length - token.length <= 5);
        });
        if (!matchesPhrase) continue;

        const contextStart = Math.max(0, index - 3);
        const before = words.slice(contextStart, index);
        const after = words.slice(index + tokens.length, index + tokens.length + 2);
        const isNegation = (word) => negations.some((negation) => word === normalizeText(negation));
        const isModifier = (word) => intensifiers.some((intensifier) => normalizeText(intensifier).split(" ").includes(word));
        let precedingNegationIndex = -1;
        for (let offset = before.length - 1; offset >= 0; offset -= 1) {
          if (isNegation(before[offset])) {
            precedingNegationIndex = offset;
            break;
          }
        }
        const wordsBetween = precedingNegationIndex < 0 ? [] : before.slice(precedingNegationIndex + 1);
        const sentimentBeforeNegation = precedingNegationIndex > 0 && before
          .slice(0, precedingNegationIndex)
          .some((word) => [...sentimentRoots].some((root) => word === root || (root.length > 4 && word.startsWith(root))));
        const negationHasContrast = precedingNegationIndex > 0
          && contrastWords.some((word) => normalizeText(word) === before[precedingNegationIndex - 1]);
        const negatedBefore = precedingNegationIndex >= 0
          && !negationHasContrast
          && !sentimentBeforeNegation
          && wordsBetween.every((word) => isModifier(word) || negationBridges.some((bridge) => normalizeText(bridge) === word));
        const negatedAfter = isNegation(after[0]) || (
          negationBridges.some((bridge) => normalizeText(bridge) === after[0]) && isNegation(after[1])
        );
        const negated = negatedBefore || negatedAfter;
        const intensified = before.some(isModifier);
        const score = (negated ? -sentiment : sentiment) * (intensified ? 1.5 : 1);
        matches.push({ phrase, score });
        tokens.forEach((token, offset) => claimedTokens.add(index + offset));
        if (score > 0) positive += score;
        else negative += Math.abs(score);
        index += tokens.length - 1;
        break;
      }
    });

  const foundPositiveEmojis = comment.match(positiveEmojis) || [];
  const foundNegativeEmojis = comment.match(negativeEmojis) || [];
  positive += foundPositiveEmojis.length;
  negative += foundNegativeEmojis.length;
  if (foundPositiveEmojis.length) matches.push({ phrase: `Olumlu emoji: ${foundPositiveEmojis.join(" ")}`, score: foundPositiveEmojis.length });
  if (foundNegativeEmojis.length) matches.push({ phrase: `Olumsuz emoji: ${foundNegativeEmojis.join(" ")}`, score: -foundNegativeEmojis.length });

  const score = positive - negative;
  const magnitude = positive + negative;
  if (score > 0) return { type: "positive", label: "Olumlu", confidence: Math.min(98, Math.round(58 + (score / magnitude) * 35)), color: "#6cae3f", matches: matches.filter((match) => match.score > 0).map((match) => match.phrase) };
  if (score < 0) return { type: "negative", label: "Olumsuz", confidence: Math.min(98, Math.round(58 + (Math.abs(score) / magnitude) * 35)), color: "#df4d55", matches: matches.filter((match) => match.score < 0).map((match) => match.phrase) };
  return { type: "neutral", label: "Nötr", confidence: magnitude ? 55 : (words.length < 4 ? 55 : 60), color: "#d7ae35", matches: [] };
}

function normalizeText(text) {
  return text.toLocaleLowerCase("tr-TR")
    .replace(/[ıİ]/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderResult(comment, sentiment) {
  result.style.setProperty("--result-color", sentiment.color);
  result.dataset.comment = comment;
  result.dataset.sentiment = sentiment.type;
  const matchedWords = sentiment.matches.length
    ? `<div class="matched-words"><strong>Tespit edilen ifadeler:</strong> ${sentiment.matches.map(escapeHtml).join(", ")}</div>`
    : `<div class="matched-words">Belirgin bir duygu ifadesi bulunamadı.</div>`;
  result.innerHTML = `
    <div class="result-header">
      <span class="result-badge"><i></i> ${sentiment.label} duygu</span>
      <span class="result-confidence">Tahmini güven: %${sentiment.confidence}</span>
    </div>
    <p class="result-text">“${escapeHtml(comment)}”</p>
    ${matchedWords}
    <button class="add-comment" type="button">Yorumlara ekle</button>`;
  result.hidden = false;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 3200);
}

function openDialog(title, content) {
  dialogTitle.textContent = title;
  dialogContent.replaceChildren(content);
  if (!dialog.open) dialog.showModal();
}

function readLocalData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    showToast(`Yerel kayıt okunamadı: ${error.message}`);
    return fallback;
  }
}

function writeLocalData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast(`Yerel kayıt yapılamadı: ${error.message}`);
    return false;
  }
}

function sentimentLabel(type) {
  return type === "positive" ? "Olumlu" : type === "negative" ? "Olumsuz" : "Nötr";
}

function platformIcon(platform) {
  const icons = {
    Instagram: ["instagram", "◎"], X: ["x-platform", "𝕏"], LinkedIn: ["linkedin", "in"],
    Facebook: ["facebook", "f"], Pinterest: ["pinterest", "P"], YouTube: ["youtube", "▶"],
    TikTok: ["tiktok", "♪"]
  };
  return icons[platform] || ["linkedin", "✦"];
}

function createMentionCard(comment) {
  const [iconClass, icon] = platformIcon(comment.platform);
  const card = document.createElement("article");
  card.className = `mention-card ${comment.sentiment}`;
  card.dataset.id = comment.id;
  card.dataset.pending = comment.pending === false ? "false" : "true";
  card.dataset.basePending = card.dataset.pending;
  card.innerHTML = `
    <div class="mention-author"><span class="author-avatar ${iconClass}">${icon}</span><div><strong>${escapeHtml(comment.author)}</strong><small>${escapeHtml(comment.time)} · ${escapeHtml(comment.platform)}</small></div><button class="card-menu" data-action="details" aria-label="Yorum ayrıntıları">•••</button></div>
    <p class="mention-text">“${escapeHtml(comment.text)}”</p>
    <div class="mention-bottom"><div class="sentiment-label"><strong>Duygu analizi</strong><span class="sentiment-value"><i></i> ${sentimentLabel(comment.sentiment)}</span></div><button class="source-link" data-action="details"><span>↗</span> Yorum detayı</button><div class="card-actions"><button data-action="reply" aria-label="Yoruma yanıt taslağı oluştur">↩</button><button data-action="share" aria-label="Yorumu paylaş veya kopyala">↗</button></div></div>`;
  return card;
}

function addAnalyzedComment() {
  const record = {
    id: `local-${Date.now()}`,
    author: "Yeni yorum",
    time: "Az önce",
    platform: "Manuel analiz",
    sentiment: result.dataset.sentiment,
    pending: true,
    text: result.dataset.comment
  };
  const saved = readLocalData("sosyal-icgoru-comments", []);
  saved.push(record);
  writeLocalData("sosyal-icgoru-comments", saved);
  liveCount += 1;
  if (record.sentiment === "positive") livePositiveCount += 1;
  const card = createMentionCard(record);
  mentionGrid.prepend(card);
  updateCount();
  applyFilter();
  updateLiveMetrics();
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Analiz edilen yorum listeye eklendi.");
  if (autoReplyEnabled) generateAutomaticReply(card);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const comment = input.value.trim();
  if (!comment) {
    input.focus();
    input.setCustomValidity("Lütfen analiz etmek için bir yorum yazın.");
    input.reportValidity();
    return;
  }
  input.setCustomValidity("");
  renderResult(comment, classifyComment(comment));
});

input.addEventListener("input", () => input.setCustomValidity(""));

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const subject = encodeURIComponent(`DATAVEX iletişim talebi - ${name}`);
  const body = encodeURIComponent(`Ad Soyad: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`);
  window.location.href = `mailto:iletisim@datavex.com?subject=${subject}&body=${body}`;
  showToast("Mesajınız e-posta uygulamanızda hazırlanıyor.");
});

function applyFilter() {
  const selected = filter.value;
  const selectedPlatform = platformFilter.value;
  const query = commentSearch.value.trim().toLocaleLowerCase("tr-TR");
  mentionGrid.querySelectorAll(".mention-card").forEach((card) => {
    const info = getCardInfo(card);
    const platform = info.metadata.split("·").pop().trim();
    const sentimentMatch = selected === "all" || card.classList.contains(selected);
    const platformMatch = selectedPlatform === "all" || platform === selectedPlatform;
    const statusMatch = activeStatFilter !== "pending" || card.dataset.pending === "true";
    const searchMatch = !query || `${info.author} ${platform} ${info.text} ${info.sentiment}`.toLocaleLowerCase("tr-TR").includes(query);
    card.hidden = !(sentimentMatch && platformMatch && statusMatch && searchMatch);
  });
  const visibleCount = mentionGrid.querySelectorAll(".mention-card:not([hidden])").length;
  document.querySelector("#mention-count").textContent = selected === "all"
    && selectedPlatform === "all" && !query && activeStatFilter !== "pending"
    ? mentionGrid.querySelectorAll(".mention-card").length
    : `${visibleCount}/${mentionGrid.querySelectorAll(".mention-card").length}`;
  renderCommentsTable();
}

function updateCount() {
  document.querySelector("#mention-count").textContent = mentionGrid.querySelectorAll(".mention-card").length;
}

filter.addEventListener("change", applyFilter);
platformFilter.addEventListener("change", () => {
  activeStatFilter = null;
  applyFilter();
});
commentSearch.addEventListener("input", applyFilter);

function platformFromCard(card) {
  return getCardInfo(card).metadata.split("·").pop().trim();
}

function timeSortValue(value) {
  if (value.includes("Az önce") || value.includes("Şimdi")) return 10000;
  if (value.includes("saat önce")) return 9000 - (Number.parseInt(value, 10) || 0) * 100;
  if (value.includes("Dün")) return 8000;
  if (value.includes("gün önce")) return 7000 - (Number.parseInt(value, 10) || 0) * 100;
  return value;
}

function renderCommentsTable() {
  const cards = [...mentionGrid.querySelectorAll(".mention-card:not([hidden])")];
  cards.sort((left, right) => {
    const a = getCardInfo(left);
    const b = getCardInfo(right);
    const valueA = sortState.key === "platform" ? platformFromCard(left)
      : sortState.key === "sentiment" ? a.sentiment
        : sortState.key === "pending" ? left.dataset.pending
          : sortState.key === "time" ? timeSortValue(a.metadata)
            : a.author;
    const valueB = sortState.key === "platform" ? platformFromCard(right)
      : sortState.key === "sentiment" ? b.sentiment
        : sortState.key === "pending" ? right.dataset.pending
          : sortState.key === "time" ? timeSortValue(b.metadata)
            : b.author;
    return String(valueA).localeCompare(String(valueB), "tr") * sortState.direction;
  });
  tableBody.replaceChildren();
  cards.forEach((card) => {
    const info = getCardInfo(card);
    const row = document.createElement("tr");
    row.dataset.id = card.dataset.id;
    const values = [info.author, platformFromCard(card), info.text, info.sentiment];
    values.forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 3) {
        const badge = document.createElement("span");
        badge.className = `table-sentiment ${card.classList.contains("positive") ? "positive" : card.classList.contains("negative") ? "negative" : "neutral"}`;
        badge.innerHTML = "<i></i>";
        badge.append(document.createTextNode(value));
        cell.append(badge);
      } else {
        cell.textContent = value;
      }
      row.append(cell);
    });
    const statusCell = document.createElement("td");
    const statusButton = document.createElement("button");
    statusButton.className = `table-action table-status ${card.dataset.pending === "true" ? "" : "resolved"}`;
    statusButton.dataset.action = "toggle-status";
    statusButton.textContent = card.dataset.pending === "true" ? "Yanıt bekliyor" : "Takip edildi";
    statusButton.setAttribute("aria-label", `Durumu değiştir: ${statusButton.textContent}`);
    statusCell.append(statusButton);
    row.append(statusCell);
    const timeCell = document.createElement("td");
    timeCell.textContent = info.metadata.split("·")[0].trim();
    row.append(timeCell);
    const actionCell = document.createElement("td");
    actionCell.innerHTML = '<button class="table-action" data-action="reply">Yanıt</button> <button class="table-action" data-action="details">Detay</button>';
    row.append(actionCell);
    tableBody.append(row);
  });
  document.querySelector("#table-empty").hidden = cards.length > 0;
}

document.querySelectorAll(".view-switch button").forEach((button) => {
  button.addEventListener("click", () => {
    const showTable = button.dataset.view === "table";
    document.querySelectorAll(".view-switch button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    mentionGrid.hidden = showTable;
    tableWrap.hidden = !showTable;
    renderCommentsTable();
  });
});

document.querySelectorAll(".comments-table [data-sort]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    sortState = { key, direction: sortState.key === key ? -sortState.direction : 1 };
    document.querySelectorAll(".comments-table [data-sort]").forEach((item) => {
      item.textContent = item.textContent.replace(/[↑↓↕]/g, "").trim() + (item.dataset.sort === key ? (sortState.direction === 1 ? " ↑" : " ↓") : " ↕");
    });
    renderCommentsTable();
  });
});

document.querySelectorAll(".stat-filter").forEach((card) => {
  const activate = () => {
    activeStatFilter = card.dataset.statFilter === "pending" ? "pending" : null;
    filter.value = card.dataset.statFilter === "positive" ? "positive" : "all";
    platformFilter.value = "all";
    commentSearch.value = "";
    applyFilter();
    document.querySelector("#mentions").scrollIntoView({ behavior: "smooth" });
    showToast(card.dataset.statFilter === "pending" ? "Yanıt bekleyen yorumlar filtrelendi." : card.dataset.statFilter === "positive" ? "Olumlu yorumlar filtrelendi." : "Tüm yorumlar gösteriliyor.");
  };
  card.addEventListener("click", activate);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

document.querySelectorAll(".bar-item").forEach((button) => {
  button.addEventListener("click", () => {
    const platform = button.dataset.platform;
    platformFilter.value = [...platformFilter.options].some((option) => option.value === platform || option.textContent === platform) ? platform : "all";
    filter.value = "all";
    activeStatFilter = null;
    commentSearch.value = "";
    applyFilter();
    document.querySelector("#mentions").scrollIntoView({ behavior: "smooth" });
    showToast(`${platform} yorumları gösteriliyor.`);
  });
});

document.querySelector("#export-comments").addEventListener("click", () => {
  const visibleCards = [...mentionGrid.querySelectorAll(".mention-card:not([hidden])")];
  const rows = visibleCards.map((card) => {
    const info = getCardInfo(card);
    return [info.author, platformFromCard(card), info.text, info.sentiment, card.dataset.pending === "true" ? "Yanıt bekliyor" : "Takip edildi", info.metadata];
  });
  downloadCsv("yorum-listesi.csv", [["Yazar", "Platform", "Yorum", "Duygu", "Durum", "Zaman"], ...rows]);
});

document.querySelectorAll(".comments-table [data-sort]").forEach((button) => {
  button.setAttribute("aria-label", `${button.dataset.sort} sütununa göre sırala`);
});

document.querySelector("#view-all").addEventListener("click", () => {
  filter.value = "all";
  platformFilter.value = "all";
  commentSearch.value = "";
  activeStatFilter = null;
  applyFilter();
  document.querySelector("#mentions").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#load-more").addEventListener("click", (event) => {
  extraDemoComments.forEach((comment) => {
    const card = createMentionCard(comment);
    mentionGrid.append(card);
    if (autoReplyEnabled) generateAutomaticReply(card);
  });
  event.currentTarget.textContent = "Tüm örnek yorumlar gösterildi";
  event.currentTarget.disabled = true;
  updateCount();
  applyFilter();
  showToast(`${extraDemoComments.length} örnek yorum daha eklendi.`);
});

function updatePeriod(announce) {
  const data = periodData[periodSelect.value];
  const total = data.total + liveCount;
  const positivePercent = total ? Math.round((data.total * data.positive / 100 + livePositiveCount) / total * 100) : data.positive;
  document.querySelector("#stat-total").textContent = total.toLocaleString("tr-TR");
  document.querySelector("#stat-positive").textContent = positivePercent;
  const pendingAdjustment = [...mentionGrid.querySelectorAll(".mention-card")].reduce((total, card) => {
    return total + (card.dataset.pending === "true" ? 1 : 0) - (card.dataset.basePending === "true" ? 1 : 0);
  }, 0);
  const pendingTotal = Math.max(0, data.pending + liveCount + pendingAdjustment);
  document.querySelector("#stat-pending").textContent = pendingTotal;
  document.querySelector("#pending-today").textContent = `${Math.max(0, data.today + liveCount + pendingAdjustment)} yorum`;
  document.querySelector("#trend-total").textContent = `↗ %${data.totalTrend.toLocaleString("tr-TR")}`;
  document.querySelector("#trend-positive").textContent = `↗ %${data.positiveTrend.toLocaleString("tr-TR")}`;
  document.querySelector("#positive-progress").style.width = `${positivePercent}%`;
  document.querySelector("#pending-progress").style.width = `${Math.min(100, (data.pending + liveCount) * 1.6)}%`;
  document.querySelector("#evolution-total").textContent = total.toLocaleString("tr-TR");
  document.querySelector("#evolution-trend").textContent = `↗ % ${data.evolutionTrend.toLocaleString("tr-TR")}`;

  document.querySelectorAll(".bar-item").forEach((item, index) => {
    const additionalActivity = Math.min(8, (livePlatformCounts[item.dataset.platform] || 0) * 2);
    item.querySelector(".bar").style.setProperty("--height", `${Math.min(100, data.sources[index] + additionalActivity)}%`);
  });
  const evolution = [...data.evolution];
  evolution[evolution.length - 1] += liveCount * 3;
  const maximum = Math.ceil(Math.max(...evolution) / 100) * 100;
  document.querySelectorAll(".line-y-labels span").forEach((label, index) => {
    label.textContent = Math.round(maximum * (4 - index) / 4);
  });
  const points = evolution.map((value, index) => ({
    x: index * 640 / (evolution.length - 1),
    y: 145 - (value / maximum) * 125
  }));
  const linePath = points.map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  document.querySelector(".chart-line").setAttribute("d", linePath);
  document.querySelector(".chart-area").setAttribute("d", `${linePath} L640 160 L0 160 Z`);
  const lastPoint = points[points.length - 1];
  document.querySelector(".line-chart circle").setAttribute("cx", lastPoint.x);
  document.querySelector(".line-chart circle").setAttribute("cy", lastPoint.y);
  document.querySelectorAll(".chart-x-labels span").forEach((label, index) => { label.textContent = data.labels[index]; });
  const periodName = periodSelect.options[periodSelect.selectedIndex].textContent;
  document.querySelector(".source-panel .panel-title-row p").textContent = `${periodName} · platformlara göre dağılım`;
  document.querySelector(".evolution-panel .panel-title-row p").textContent = `${periodName} · yorum değişimi`;
  if (announce !== false) showToast(`Özet veriler ${periodName.toLocaleLowerCase("tr-TR")} için güncellendi.`);
}

periodSelect.addEventListener("change", updatePeriod);

function downloadCsv(filename, rows) {
  const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Grafik verileri CSV olarak indirildi.");
}

document.querySelectorAll("[data-export]").forEach((button) => {
  button.addEventListener("click", () => {
    const data = periodData[periodSelect.value];
    if (button.dataset.export === "sources") {
      const platforms = [...document.querySelectorAll(".bar-item")].map((item, index) => [item.dataset.platform, data.sources[index]]);
      downloadCsv("yorum-kaynaklari.csv", [["Platform", "Grafikte gösterilen değer (%)"], ...platforms]);
      return;
    }
    const rows = data.evolution.map((value, index) => [index + 1, value]);
    downloadCsv("yorum-egilimi.csv", [["Dönem", "Yorum sayısı"], ...rows]);
  });
});

function getCardInfo(card) {
  const author = card.querySelector(".mention-author strong")?.textContent || "Bilinmeyen kullanıcı";
  const metadata = card.querySelector(".mention-author small")?.textContent || "Bilgi yok";
  const platform = metadata.split("·").pop().trim();
  const text = (card.querySelector(".mention-text")?.textContent || "").replace(/^“|”$/g, "");
  const sentiment = card.classList.contains("positive") ? "Olumlu" : card.classList.contains("negative") ? "Olumsuz" : "Nötr";
  return { author, metadata, platform, text, sentiment, id: card.dataset.id || author };
}

function showCommentDetails(card) {
  const info = getCardInfo(card);
  const content = document.createElement("div");
  content.className = "detail-content";
  const notice = document.createElement("p");
  notice.className = "dialog-notice";
  notice.textContent = "Bu bir örnek yorumdur; gerçek sosyal medya gönderi bağlantısı tanımlı değildir.";
  content.innerHTML = `<p><strong>Yazar</strong><span></span></p><p><strong>Kaynak ve zaman</strong><span></span></p><p><strong>Duygu</strong><span></span></p><p><strong>Yorum</strong><span></span></p>`;
  const values = content.querySelectorAll("p span");
  [info.author, info.metadata, info.sentiment, info.text].forEach((value, index) => { values[index].textContent = value; });
  content.append(notice);
  openDialog("Yorum ayrıntısı", content);
}

async function generateAutomaticReply(card) {
  const info = getCardInfo(card);
  const sentiment = card.classList.contains("positive")
    ? "positive"
    : card.classList.contains("negative") ? "negative" : "neutral";
  const replyButton = card.querySelector('[data-action="reply"]');
  if (replyButton) {
    replyButton.disabled = true;
    replyButton.textContent = "...";
  }
  try {
    const response = await fetch("/api/ai/reply", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: info.text, platform: info.platform, sentiment })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || typeof result.reply !== "string" || !result.reply.trim()) {
      throw new Error(result.error || "Yapay zekâ yanıtı oluşturamadı.");
    }
    const currentReplies = readLocalData("sosyal-icgoru-replies", {});
    currentReplies[info.id] = result.reply.trim();
    writeLocalData("sosyal-icgoru-replies", currentReplies);
    card.dataset.pending = "false";
    card.dataset.autoReply = "ready";
    if (replyButton) replyButton.setAttribute("aria-label", "AI yanıtını düzenle veya gönder");
    applyFilter();
    showToast("Yeni yoruma otomatik AI yanıt taslağı hazırlandı.");
  } catch (error) {
    card.dataset.autoReply = "error";
    showToast(error.message);
  } finally {
    if (replyButton) {
      replyButton.disabled = false;
      replyButton.textContent = "↩";
    }
  }
}

function showReplyDialog(card) {
  const info = getCardInfo(card);
  const savedReplies = readLocalData("sosyal-icgoru-replies", {});
  const formElement = document.createElement("form");
  formElement.className = "reply-form";
  formElement.innerHTML = `<p class="reply-context"></p><label for="reply-draft">Yanıt taslağı</label><textarea id="reply-draft" maxlength="1000" required placeholder="Yanıtınızı yazın..."></textarea><div class="ai-reply-controls"><button type="button" class="secondary-button ai-reply-button">Yapay zekâ ile yanıt öner</button><span class="ai-reply-status" aria-live="polite"></span></div><p class="dialog-notice">Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.</p><div class="dialog-actions"><button type="button" class="secondary-button dialog-close-action">Vazgeç</button><button type="submit" class="analyze-button">Taslağı kaydet</button></div>`;
  formElement.querySelector(".reply-context").textContent = `${info.author} adlı kullanıcının yorumuna yanıt`;
  const textarea = formElement.querySelector("#reply-draft");
  textarea.value = savedReplies[info.id] || "";
  openDialog("Yanıt taslağı", formElement);
  formElement.querySelector(".dialog-close-action").addEventListener("click", () => dialog.close());
  formElement.querySelector(".ai-reply-button").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const status = formElement.querySelector(".ai-reply-status");
    const sentiment = card.classList.contains("positive")
      ? "positive"
      : card.classList.contains("negative") ? "negative" : "neutral";
    button.disabled = true;
    button.textContent = "Yanıt hazırlanıyor...";
    status.textContent = "";
    try {
      const response = await fetch("/api/ai/reply", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment: info.text, platform: info.platform, sentiment })
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error(response.ok
          ? "Yapay zekâ sunucusu geçersiz yanıt döndürdü."
          : `Yapay zekâ sunucusu HTTP ${response.status} yanıtı verdi. Node sunucusunu ve OpenAI ayarlarını kontrol edin.`);
      }
      if (!response.ok) throw new Error(result.error || `Sunucu ${response.status} yanıtı verdi.`);
      if (typeof result.reply !== "string" || !result.reply.trim()) {
        throw new Error("Yapay zekâ boş yanıt döndürdü. Tekrar deneyin.");
      }
      textarea.value = result.reply.trim();
      status.textContent = "Taslak hazır. Göndermeden önce kontrol edip düzenleyebilirsin.";
    } catch (error) {
      status.textContent = error instanceof TypeError
        ? "Yapay zekâ sunucusuna ulaşılamadı. Sunucuyu ve OpenAI ayarlarını kontrol edin."
        : error.message;
    } finally {
      button.disabled = false;
      button.textContent = "Yapay zekâ ile yanıt öner";
    }
  });
  formElement.addEventListener("submit", (event) => {
    event.preventDefault();
    const draft = formElement.querySelector("textarea").value.trim();
    const currentReplies = readLocalData("sosyal-icgoru-replies", {});
    currentReplies[info.id] = draft;
    if (writeLocalData("sosyal-icgoru-replies", currentReplies)) {
      dialog.close();
      showToast("Yanıt taslağı bu tarayıcıya kaydedildi.");
    }
  });
}

async function shareComment(card) {
  const info = getCardInfo(card);
  const shareText = `${info.author}: ${info.text}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: "DATAVEX yorumu", text: shareText });
      return;
    }
    await navigator.clipboard.writeText(shareText);
    showToast("Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.");
  } catch (error) {
    if (error.name === "AbortError") return;
    showShareFallback(shareText);
  }
}

function showShareFallback(shareText) {
  const formElement = document.createElement("form");
  formElement.className = "reply-form";
  formElement.innerHTML = `<label for="share-text">Kopyalayıp paylaşabileceğin metin</label><textarea id="share-text" readonly></textarea><div class="dialog-actions"><button type="button" class="secondary-button dialog-close-action">Kapat</button><button type="button" class="analyze-button copy-share">Metni kopyala</button></div>`;
  formElement.querySelector("textarea").value = shareText;
  openDialog("Yorumu paylaş", formElement);
  formElement.querySelector(".dialog-close-action").addEventListener("click", () => dialog.close());
  formElement.querySelector(".copy-share").addEventListener("click", async () => {
    const textarea = formElement.querySelector("textarea");
    try {
      await navigator.clipboard.writeText(textarea.value);
      dialog.close();
      showToast("Yorum panoya kopyalandı.");
    } catch (error) {
      textarea.focus();
      textarea.select();
      const copied = document.execCommand("copy");
      if (copied) {
        dialog.close();
        showToast("Yorum panoya kopyalandı.");
      } else {
        showToast("Kopyalama izni yok. Metni seçip kendin kopyalayabilirsin.");
      }
    }
  });
}

function findMentionCard(id) {
  return [...mentionGrid.querySelectorAll(".mention-card")].find((card) => card.dataset.id === id);
}

function toggleFollowUpStatus(card) {
  const pending = card.dataset.pending !== "true";
  card.dataset.pending = String(pending);
  const statuses = readLocalData("sosyal-icgoru-statuses", {});
  statuses[card.dataset.id] = pending;
  writeLocalData("sosyal-icgoru-statuses", statuses);
  applyFilter();
  showToast(pending ? "Yorum tekrar yanıt bekliyor olarak işaretlendi." : "Yorum takip edildi olarak işaretlendi.");
}

mentionsSection.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const row = button.closest("tr[data-id]");
  const card = button.closest(".mention-card") || (row ? findMentionCard(row.dataset.id) : null);
  if (!card) return;
  if (button.dataset.action === "details") showCommentDetails(card);
  if (button.dataset.action === "reply") showReplyDialog(card);
  if (button.dataset.action === "share") shareComment(card);
  if (button.dataset.action === "toggle-status") toggleFollowUpStatus(card);
});

profileButton.addEventListener("click", () => {
  const isExpanded = profileButton.getAttribute("aria-expanded") === "true";
  profileButton.setAttribute("aria-expanded", String(!isExpanded));
  profileMenu.hidden = isExpanded;
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".profile-wrap") && !profileMenu.hidden) {
    profileMenu.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#about-button").addEventListener("click", () => {
  profileMenu.hidden = true;
  profileButton.setAttribute("aria-expanded", "false");
  const content = document.createElement("div");
  content.className = "detail-content";
  content.innerHTML = "<p><strong>Çalışma biçimi</strong><span>Duygu analizi tarayıcıda sözlük tabanlıdır. Yapay zekâ yanıtları sunucu üzerinden OpenAI API ile üretilir.</span></p><p><strong>Veri durumu</strong><span>Grafik ve yorum kartları örnek veridir. Sosyal hesaplar ve yapay zekâ, sunucu anahtarları ayarlanmadıkça çalışmaz.</span></p><p><strong>Otomatik yanıtlar</strong><span>Yeni yorumlara açtığında yapay zekâ yanıt taslağını otomatik oluşturur. Gerçek platformlarda yayımlama için ilgili sosyal medya hesabı ve yorum yazma API onayı gerekir.</span></p><p><strong>Yerel kayıtlar</strong><span>Eklediğin analizler ve yanıt taslakları bu tarayıcının yerel depolamasında saklanır.</span></p>";
  openDialog("Uygulama hakkında", content);
});

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => dialog.close());
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function applyTheme(theme) {
  const monochrome = theme === "monochrome";
  if (monochrome) document.documentElement.dataset.theme = "monochrome";
  else delete document.documentElement.dataset.theme;
  themeToggle.setAttribute("aria-pressed", String(monochrome));
  themeToggle.setAttribute("aria-label", monochrome ? "Renkli temaya geç" : "Siyah-beyaz temayı aç");
  themeToggleLabel.textContent = monochrome ? "Siyah-beyaz" : "Renkli";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", monochrome ? "#111111" : "#087f77");
}

applyTheme(readLocalData("datavex-theme", "color"));
themeToggle.addEventListener("click", () => {
  const monochrome = document.documentElement.dataset.theme !== "monochrome";
  const theme = monochrome ? "monochrome" : "color";
  applyTheme(theme);
  writeLocalData("datavex-theme", theme);
  showToast(monochrome ? "Siyah-beyaz tema etkinleşti." : "Renkli tema etkinleşti.");
});

const autoReplyToggle = document.querySelector("#auto-reply-toggle");
autoReplyToggle.setAttribute("aria-pressed", String(autoReplyEnabled));
autoReplyToggle.querySelector("span").textContent = autoReplyEnabled
  ? "Otomatik AI yanıtı açık"
  : "Otomatik AI yanıtı";
autoReplyToggle.addEventListener("click", async () => {
  try {
    const statusResponse = await fetch("/api/status", { credentials: "same-origin", cache: "no-store" });
    if (!statusResponse.ok) throw new Error("Sunucu durumu alınamadı.");
    const status = await statusResponse.json();
    aiConfigured = Boolean(status.aiConfigured);
  } catch {
    aiConfigured = false;
  }
  if (!aiConfigured) {
    autoReplyEnabled = false;
    writeLocalData("datavex-auto-reply", false);
    autoReplyToggle.setAttribute("aria-pressed", "false");
    autoReplyToggle.querySelector("span").textContent = "Otomatik AI yanıtı";
    const content = document.createElement("div");
    content.className = "detail-content";
    content.innerHTML = "<p><strong>AI anahtarı gerekli</strong><span>Sunucuda <code>OPENAI_API_KEY</code> tanımlı değil. Anahtarı yalnızca sunucudaki <code>.env</code> dosyasına ekleyin ve Node sunucusunu yeniden başlatın.</span></p><p><strong>Yerel sunucu</strong><span>Sunucuyu yeniden başlatmadan önce <code>OPENAI_MODEL</code> değerini isteğe bağlı olarak ayarlayabilirsiniz.</span></p><p class=\"dialog-notice\">API anahtarını tarayıcıya, HTML dosyasına veya sohbet mesajına yazmayın.</p>";
    openDialog("Yapay zekâyı etkinleştir", content);
    showToast("Açmadan önce sunucuya OpenAI API anahtarı eklenmeli.");
    return;
  }
  autoReplyEnabled = !autoReplyEnabled;
  writeLocalData("datavex-auto-reply", autoReplyEnabled);
  autoReplyToggle.setAttribute("aria-pressed", String(autoReplyEnabled));
  autoReplyToggle.querySelector("span").textContent = autoReplyEnabled
    ? "Otomatik AI yanıtı açık"
    : "Otomatik AI yanıtı";
  showToast(autoReplyEnabled
    ? "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak."
    : "Otomatik AI yanıtları durduruldu.");
});

document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".main-nav .nav-link").forEach((navLink) => navLink.classList.remove("active"));
    link.classList.add("active");
  });
});

const savedStatuses = readLocalData("sosyal-icgoru-statuses", {});
mentionGrid.querySelectorAll(".mention-card").forEach((card) => {
  card.dataset.basePending = card.dataset.pending;
  if (Object.prototype.hasOwnProperty.call(savedStatuses, card.dataset.id)) {
    card.dataset.pending = String(savedStatuses[card.dataset.id]);
  }
});
const savedComments = readLocalData("sosyal-icgoru-comments", []);
liveCount = savedComments.length;
livePositiveCount = savedComments.filter((comment) => comment.sentiment === "positive").length;
savedComments.forEach((comment) => {
  const card = createMentionCard(comment);
  if (Object.prototype.hasOwnProperty.call(savedStatuses, comment.id)) {
    card.dataset.pending = String(savedStatuses[comment.id]);
  }
  mentionGrid.prepend(card);
});
updateCount();
updatePeriod(false);
result.addEventListener("click", (event) => {
  if (event.target.closest(".add-comment")) addAnalyzedComment();
});

function providerSetup(provider) {
  const configs = {
    Meta: { title: "Instagram & Facebook (Meta)", variables: "META_APP_ID, META_APP_SECRET", access: "Yorumları okumak ve yanıtlamak için pages_read_engagement, pages_manage_engagement ve Instagram yorum izinleri; Meta uygulama incelemesi" },
    LinkedIn: { title: "LinkedIn", variables: "LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET", access: "Organizasyon yorumlarını okuyup yazmak için onaylı r_organization_social_feed ve w_organization_social_feed izinleri" },
    YouTube: { title: "YouTube", variables: "GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET", access: "YouTube Data API v3 ve yorum yanıtları için youtube.force-ssl OAuth kapsamı" },
    X: { title: "X", variables: "X_CLIENT_ID, X_CLIENT_SECRET", access: "Yorumları okuyup yanıtlamak için tweet.read ve tweet.write izinleri ile uygun X API erişimi" },
    TikTok: { title: "TikTok", variables: "TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET", access: "Login Kit tek başına yorum yanıt izni sağlamaz; yorum API ürünü ve TikTok onayı ayrıca gerekir" }
  };
  const config = configs[provider];
  if (!config) return;
  const content = document.createElement("div");
  content.className = "detail-content setup-content";
  content.innerHTML = `<p><strong>Sağlayıcı</strong><span></span></p><p><strong>Gereken erişim</strong><span></span></p><p><strong>Sunucuda tutulacak ortam değişkenleri</strong><code></code></p><p><strong>Geri dönüş adresi</strong><code></code></p><p><strong>Bağlantı akışı</strong><span>OAuth izni → hesabı doğrulama → tokenları sunucuda AES-256-GCM ile şifreli saklama. Gerçek yorum akışı ve otomatik yanıt yayımlama henüz etkin değil.</span></p><p class="dialog-notice">Sunucu Node.js 20+ ile çalışır. Geliştirici anahtarlarını yalnızca sunucudaki .env dosyasına ekleyin; bu pencerede veya tarayıcıya asla yazmayın. HTTPS alan adı ve platform tarafındaki OAuth geri dönüş adresi eşleşmesi gerekir.</p>`;
  content.querySelectorAll("span")[0].textContent = config.title;
  content.querySelectorAll("span")[1].textContent = config.access;
  content.querySelectorAll("code")[0].textContent = config.variables;
  content.querySelectorAll("code")[1].textContent = `/api/oauth/${provider.toLowerCase()}/callback`;
  openDialog(`${config.title} kurulumu`, content);
}

const providerIds = {
  Meta: "meta",
  LinkedIn: "linkedin",
  YouTube: "youtube",
  X: "x",
  TikTok: "tiktok"
};
let connectionStatusAvailable = false;

function updateConnectionCard(provider, status) {
  const card = document.querySelector(`.connection-card[data-provider="${provider}"]`);
  if (!card) return;
  const state = card.querySelector(".connection-state");
  const button = card.querySelector(".connection-button");
  if (status.connected) {
    state.textContent = `Bağlı: ${status.displayName}`;
    button.textContent = "Uygulamadan kaldır";
    button.dataset.connected = "true";
  } else {
    state.textContent = status.configured ? "Bağlı değil" : "Sunucu ayarı gerekli";
    button.textContent = status.configured ? "Hesabı bağla" : "Kurulum bilgisi";
    button.dataset.connected = "false";
  }
}

async function refreshConnectionStatus() {
  const statusBadge = document.querySelector("#api-status");
  const statusLabel = document.querySelector("#api-status-label");
  const summary = document.querySelector("#connection-summary");
  const message = document.querySelector("#connection-message");
  try {
    const response = await fetch("/api/status", { credentials: "same-origin", cache: "no-store" });
    if (!response.ok) throw new Error(`Sunucu ${response.status} yanıtı verdi.`);
    const result = await response.json();
    connectionStatusAvailable = true;
    aiConfigured = Boolean(result.aiConfigured);
    if (!aiConfigured && autoReplyEnabled) {
      autoReplyEnabled = false;
      writeLocalData("datavex-auto-reply", false);
      autoReplyToggle.setAttribute("aria-pressed", "false");
      autoReplyToggle.querySelector("span").textContent = "Otomatik AI yanıtı";
    }
    const connected = result.providers.filter((provider) => provider.connected);
    const configured = result.providers.filter((provider) => provider.configured);
    result.providers.forEach((provider) => {
      const cardProvider = Object.keys(providerIds).find((key) => providerIds[key] === provider.id);
      if (cardProvider) updateConnectionCard(cardProvider, provider);
    });
    statusBadge.dataset.state = connected.length ? "ready" : configured.length ? "configured" : "setup";
    statusLabel.textContent = connected.length ? `${connected.length} hesap bağlı` : configured.length ? "OAuth hazır" : "OAuth yapılandırması gerekli";
    summary.textContent = connected.length ? `${connected.length} sosyal hesap OAuth ile bağlı.` : "Henüz gerçek hesap bağlı değil.";
    message.textContent = "Yorumlar demo verisidir. Otomatik yanıt yayımlama için her platformda yorum okuma/yazma API’si ve onayı gerekir; TikTok Login Kit tek başına yorum erişimi sağlamaz.";
    const callback = new URLSearchParams(location.search);
    if (callback.get("oauth") === "connected") {
      showToast(`${callback.get("provider") || "Sosyal medya"} hesabı bağlandı.`);
      history.replaceState(null, "", location.pathname);
    } else if (callback.get("oauth") === "error") {
      showToast("Hesap bağlanamadı. Uygulama izinlerini ve geri dönüş adresini kontrol edin.");
      history.replaceState(null, "", location.pathname);
    }
  } catch (error) {
    connectionStatusAvailable = false;
    statusBadge.dataset.state = "setup";
    statusLabel.textContent = "Sunucu bağlantısı yok";
    summary.textContent = "Hesap bağlantı sunucusu henüz hazır değil.";
    message.textContent = "Node.js 20+ sunucusunu başlatın ve .env dosyasındaki HTTPS adresi, uygulama girişi ve şifreleme anahtarını ayarlayın. Demo yorumları gerçek hesaplardan gelmez.";
    console.info("OAuth status is unavailable:", error.message);
  }
}

document.querySelectorAll(".connection-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const provider = button.dataset.provider;
    const providerId = providerIds[provider];
    if (!connectionStatusAvailable) {
      providerSetup(provider);
      return;
    }
    if (button.dataset.connected === "true") {
      if (!window.confirm(`${provider} hesabının token kaydı bu uygulamadan silinecek. Platformdaki uygulama izni açık kalabilir; onu platform ayarlarından ayrıca kaldırmalısın. Devam edilsin mi?`)) return;
      try {
        const response = await fetch(`/api/oauth/${providerId}`, { method: "DELETE", credentials: "same-origin" });
        if (!response.ok) throw new Error(`Sunucu ${response.status} yanıtı verdi.`);
        await refreshConnectionStatus();
        showToast(`${provider} token kaydı uygulamadan kaldırıldı.`);
      } catch (error) {
        showToast(`Bağlantı kaldırılamadı: ${error.message}`);
      }
      return;
    }
    const card = document.querySelector(`.connection-card[data-provider="${provider}"]`);
    if (card.querySelector(".connection-state").textContent === "Sunucu ayarı gerekli") {
      providerSetup(provider);
      return;
    }
    location.assign(`/api/oauth/${providerId}/start`);
  });
});

refreshConnectionStatus();

function updateLiveTimestamp() {
  document.querySelector("#last-updated").textContent = new Date().toLocaleTimeString("tr-TR");
}

function updateLiveMetrics() {
  updatePeriod(false);
}

function addLiveDemoComment() {
  const examples = [
    { platform: "Instagram", sentiment: "positive", text: "Yeni ürününüzü denedim, gerçekten çok beğendim!" },
    { platform: "LinkedIn", sentiment: "neutral", text: "Yeni hizmetinizin detaylarını nereden inceleyebilirim?" },
    { platform: "X", sentiment: "negative", text: "Destek talebime henüz dönüş alamadım." },
    { platform: "YouTube", sentiment: "positive", text: "Anlatım çok faydalı oldu, teşekkürler!" },
    { platform: "TikTok", sentiment: "negative", text: "Video açılmıyor, tekrar yükleyebilir misiniz?" }
  ];
  const example = examples[liveCount % examples.length];
  livePlatformCounts[example.platform] = (livePlatformCounts[example.platform] || 0) + 1;
  if (example.sentiment === "positive") livePositiveCount += 1;
  const card = createMentionCard({
    id: `live-${Date.now()}`,
    author: "Demo akışı",
    time: "Az önce",
    platform: example.platform,
    sentiment: example.sentiment,
    pending: true,
    text: example.text
  });
  mentionGrid.prepend(card);
  liveCount += 1;
  updateCount();
  applyFilter();
  updateLiveMetrics();
  updateLiveTimestamp();
  showToast(`Demo akışına yeni ${example.platform} yorumu geldi.`);
  if (autoReplyEnabled) generateAutomaticReply(card);
}

function startLiveDemo() {
  window.clearInterval(liveTimer);
  liveTimer = window.setInterval(addLiveDemoComment, 20000);
  livePaused = false;
  document.querySelector(".live-controls").classList.remove("paused");
  document.querySelector("#live-toggle").textContent = "Akışı duraklat";
  document.querySelector("#live-toggle").setAttribute("aria-pressed", "true");
  document.querySelector("#live-status-text").textContent = "Demo akışı canlı";
  updateLiveTimestamp();
}

document.querySelector("#live-toggle").addEventListener("click", (event) => {
  if (livePaused) {
    startLiveDemo();
    showToast("Demo yorum akışı yeniden başlatıldı.");
  } else {
    window.clearInterval(liveTimer);
    livePaused = true;
    document.querySelector(".live-controls").classList.add("paused");
    event.currentTarget.textContent = "Akışı başlat";
    event.currentTarget.setAttribute("aria-pressed", "false");
    document.querySelector("#live-status-text").textContent = "Demo akışı duraklatıldı";
    showToast("Demo yorum akışı duraklatıldı.");
  }
});

startLiveDemo();
