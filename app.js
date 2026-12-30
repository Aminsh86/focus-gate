// لینک Web App گوگل اسکریپتت را اینجا بگذار (یا از آیکون ⚙️ وارد کن)
const DEFAULT_API_URL = "https://script.google.com/macros/s/AKfycbwCx6xnmWMsDd6D4FLAYJllfIG6nvB-QQTgnNQ9URQRHB6pmDASdeIv2BMjRnb9CiBP/exec";

let topics = [];
let activeTopic = null;
let currentProblem = "";
let shuffleQueues = {};
let selectedPhotoBase64 = "";
let selectedPhotoMime = "";

const el = id => document.getElementById(id);

function getApiUrl() {
  return localStorage.getItem("HARD_STUDY_API_URL") || DEFAULT_API_URL;
}

function renderMath(container) {
  if (typeof renderMathInElement === "function") {
    renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
}

// شافل واقعی بدون تکرار تا پایان سوالات هر مبحث
function nextShuffledQuestion(topic) {
  if (!topic.questions || topic.questions.length === 0) return null;
  if (!shuffleQueues[topic.id] || shuffleQueues[topic.id].length === 0) {
    const copy = [...topic.questions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    shuffleQueues[topic.id] = copy;
  }
  return shuffleQueues[topic.id].pop();
}

async function init() {
  const res = await fetch("questions.json");
  topics = await res.json();
  renderTopicList();
  bindEvents();
  if (topics.length > 0) selectTopic(topics[0]);
}

function renderTopicList() {
  const nav = el("topicList");
  nav.innerHTML = "";
  topics.forEach(t => {
    const btn = document.createElement("button");
    btn.className = "topic-btn" + (t.isEnglish ? " is-en" : "") + (t.isSpecial ? " is-special" : "");
    btn.dataset.id = t.id;
    btn.textContent = t.title;
    btn.onclick = () => {
      if (t.isSpecial) {
        el("customTopicBox").classList.toggle("hidden");
        el("customTopicInput").focus();
        return;
      }
      el("customTopicBox").classList.add("hidden");
      selectTopic(t);
      el("sidebar").classList.remove("open");
    };
    nav.appendChild(btn);
  });
}

function selectTopic(topic) {
  activeTopic = topic;
  document.querySelectorAll(".topic-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.id === topic.id);
  });
  el("activeTopicBadge").textContent = topic.title;
  el("statusBox").classList.add("hidden");

  const q = nextShuffledQuestion(topic);
  if (q) {
    currentProblem = q;
    el("problemBody").textContent = q;
    renderMath(el("problemBody"));
  } else {
    currentProblem = "";
    el("problemBody").textContent = "برای این موضوع روی «✨ طرح سوال با جمینای» بزن تا یک سوال تازه بسازد.";
  }
}

async function postToGas(payload) {
  const url = getApiUrl();
  if (!url || url.includes("YOUR_SCRIPT_ID")) {
    throw new Error("ابتدا روی چرخ‌دنده ⚙️ بزن و لینک Web App گوگل اسکریپتت را ذخیره کن.");
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return await res.json();
}

async function generateAiProblem() {
  if (!activeTopic) return;
  const btn = el("aiGenBtn");
  btn.disabled = true;
  btn.textContent = "در حال طراحی سوال...";
  el("statusBox").classList.add("hidden");

  try {
    const data = await postToGas({
      action: "generate",
      course: activeTopic.title,
      chapter: activeTopic.title
    });
    if (!data.success) throw new Error(data.message);
    currentProblem = data.problem;
    el("problemBody").textContent = currentProblem;
    renderMath(el("problemBody"));
  } catch (err) {
    showStatus(false, err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "✨ طرح سوال با جمینای";
  }
}

async function submitSolution() {
  if (!activeTopic || !currentProblem) {
    showStatus(false, "ابتدا یک مسئله انتخاب یا با جمینای تولید کن.");
    return;
  }
  const btn = el("submitBtn");
  btn.disabled = true;
  btn.textContent = "در حال تحلیل راه‌حل توسط جمینای...";
  el("statusBox").classList.add("hidden");

  try {
    const data = await postToGas({
      action: "verify",
      course: activeTopic.title,
      chapter: activeTopic.title,
      problemText: currentProblem,
      solutionText: el("solutionInput").value,
      imageBase64: selectedPhotoBase64,
      mimeType: selectedPhotoMime
    });
    showStatus(data.success, data.message);
  } catch (err) {
    showStatus(false, "خطا در ارتباط: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "بررسی توسط جمینای و ارسال پین یک‌بارمصرف 🔓";
  }
}

function showStatus(ok, msg) {
  const box = el("statusBox");
  box.className = "status-box " + (ok ? "ok" : "err");
  box.textContent = msg;
  box.classList.remove("hidden");
}

function compressImage(file) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxW = 1024;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
      selectedPhotoBase64 = dataUrl.split(",")[1];
      selectedPhotoMime = "image/jpeg";
      el("photoPreview").src = dataUrl;
      el("photoPreview").classList.remove("hidden");
      el("dropzonePlaceholder").classList.add("hidden");
      el("clearPhotoBtn").classList.remove("hidden");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearPhoto() {
  selectedPhotoBase64 = "";
  selectedPhotoMime = "";
  el("photoInput").value = "";
  el("photoPreview").classList.add("hidden");
  el("dropzonePlaceholder").classList.remove("hidden");
  el("clearPhotoBtn").classList.add("hidden");
}

function bindEvents() {
  el("menuToggle").onclick = () => el("sidebar").classList.toggle("open");
  el("closeSidebar").onclick = () => el("sidebar").classList.remove("open");

  el("shuffleBtn").onclick = () => {
    if (!activeTopic) return;
    const q = nextShuffledQuestion(activeTopic);
    if (q) {
      currentProblem = q;
      el("problemBody").textContent = q;
      renderMath(el("problemBody"));
    } else {
      generateAiProblem();
    }
  };

  el("aiGenBtn").onclick = generateAiProblem;
  el("submitBtn").onclick = submitSolution;
  el("clearPhotoBtn").onclick = clearPhoto;

  el("photoInput").onchange = e => {
    if (e.target.files[0]) compressImage(e.target.files[0]);
  };

  // اعمال موضوع دلخواه از "+ سایر موضوعات"
  el("applyCustomTopic").onclick = () => {
    const name = el("customTopicInput").value.trim();
    if (!name) return;
    selectTopic({ id: "custom_" + Date.now(), title: name, questions: [] });
    el("customTopicBox").classList.add("hidden");
    el("sidebar").classList.remove("open");
    generateAiProblem();
  };

  // مودال تنظیمات
  el("settingsBtn").onclick = () => {
    el("apiUrlInput").value = getApiUrl().includes("YOUR_SCRIPT_ID") ? "" : getApiUrl();
    el("settingsModal").classList.remove("hidden");
  };
  el("closeSettingsBtn").onclick = () => el("settingsModal").classList.add("hidden");
  el("saveSettingsBtn").onclick = () => {
    localStorage.setItem("HARD_STUDY_API_URL", el("apiUrlInput").value.trim());
    el("settingsModal").classList.add("hidden");
  };
}

init();
