(() => {
  "use strict";

  const DEMOS = {
    song: {
      id: "BddP6PYo2gs",
      title: "Kesariya · Brahmāstra",
      category: "HINDI SONG",
      duration: "04:28",
      segments: [
        { start: 79, end: 88, text: "Kesariya tera ishq", keywords: "kesariya tera ishq hai piya, chorus, love song", tag: "CHORUS" },
        { start: 166, end: 174, text: "Kesariya tera ishq", keywords: "kesariya tera ishq hai piya, chorus, repeat", tag: "CHORUS" },
        { start: 233, end: 242, text: "Kesariya tera ishq", keywords: "kesariya tera ishq hai piya, chorus, repeat", tag: "CHORUS" },
        { start: 136, end: 145, text: "Rang jaaun jo main haath lagaun", keywords: "rang jaaun jo main haath lagaun, rang jaoon, lyric", tag: "VERSE" }
      ]
    },
    dialogue: {
      id: "yJ1uLVgv3Vg",
      title: "All is well · 3 Idiots",
      category: "BOLLYWOOD",
      duration: "03:45",
      segments: [
        { start: 28, end: 35, text: "All is well", keywords: "all izz well, all is well, chinta mat karo, movie dialogue", tag: "DIALOGUE" },
        { start: 85, end: 92, text: "All is well", keywords: "all izz well, all is well, repeat, movie dialogue", tag: "REPEAT" },
        { start: 151, end: 158, text: "All is well", keywords: "all izz well, all is well, repeat, movie dialogue", tag: "REPEAT" },
        { start: 56, end: 64, text: "Chinta mat karo", keywords: "chinta mat karo, don't worry, relax, dialogue", tag: "DIALOGUE" }
      ]
    },
    lecture: {
      id: "ODqghQdR4KY",
      title: "Normalization · DBMS lecture",
      category: "COLLEGE LECTURE",
      duration: "01:18:32",
      segments: [
        { start: 761, end: 775, text: "Normalization reduces data redundancy", keywords: "normalization, normalize, sir explained, samjhaya, data redundancy, duplicate data", tag: "NORMALIZATION" },
        { start: 848, end: 863, text: "First normal form keeps values atomic", keywords: "1nf, first normal form, atomic values, normalization, first form", tag: "1NF" },
        { start: 1336, end: 1352, text: "Second normal form removes partial dependency", keywords: "2nf, second normal form, partial dependency, normalization", tag: "2NF" },
        { start: 1764, end: 1780, text: "Boyce Codd normal form", keywords: "bcnf, boyce codd, normal form, normalization", tag: "BCNF" }
      ]
    }
  };

  const HINDI_NUMBERS = {
    ek: 1, eka: 1, one: 1, do: 2, two: 2, teen: 3, tin: 3, three: 3, char: 4, chaar: 4, four: 4,
    panch: 5, paanch: 5, five: 5, chhe: 6, cheh: 6, chhah: 6, six: 6, saat: 7, sat: 7, seven: 7,
    aath: 8, ath: 8, eight: 8, nau: 9, no: 9, nine: 9, das: 10, ten: 10, gyarah: 11, gyaarah: 11,
    eleven: 11, barah: 12, bara: 12, baarah: 12, baaraha: 12, twelve: 12, terah: 13, thirteen: 13,
    chaudah: 14, chaudha: 14, fourteen: 14, pandrah: 15, pandra: 15, fifteen: 15, solah: 16, sixteen: 16,
    satrah: 17, seventeen: 17, atharah: 18, athara: 18, eighteen: 18, unnis: 19, unnees: 19, nineteen: 19,
    bees: 20, bis: 20, twenty: 20, ikkis: 21, ikkīs: 21, baees: 22, bais: 22, baais: 22, teis: 23,
    teiis: 23, chaubis: 24, pachis: 25, pachees: 25, chabbis: 26, sattais: 27, athais: 28, untis: 29,
    tees: 30, tis: 30, thirty: 30, iktalis: 31, battis: 32, taitis: 33, chauntis: 34, paintis: 35,
    chhattis: 36, saintis: 37, adtis: 38, untalis: 39, chalis: 40, chalees: 40, chaalis: 40, chaalees: 40, forty: 40,
    iktalis: 41, bayalis: 42, tiralis: 43, chawalis: 44, paintalis: 45, chiyalis: 46, saintalis: 47,
    adtalis: 48, unchaas: 49, pachaas: 50, pachas: 50, fifty: 50, saath: 60, sixty: 60
  };
  const STOP_WORDS = new Set(("woh wo vo ye yeh jahan jahaan wahan line part phrase lyric play karo kar do chalao chala de dijiye please mujhe that where when the a an to at from this is was were are i me my you your it and of for on in par pe par se abhi wala waali wala hai hain ho raha rahi sir ne did explain explained samjhaya samjha do go jump repeat next match song video clip mujhe yahan resume continue start" ).split(/\s+/));
  const DEV_CONSONANTS = {
    "क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"ng","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"ny",
    "ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n",
    "प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh",
    "ष":"sh","स":"s","ह":"h","ळ":"l","क़":"q","ख़":"kh","ग़":"gh","ज़":"z","ड़":"r","ढ़":"rh","फ़":"f"
  };
  const DEV_VOWELS = { "अ":"a","आ":"aa","इ":"i","ई":"ee","उ":"u","ऊ":"oo","ऋ":"ri","ए":"e","ऐ":"ai","ओ":"o","औ":"au" };
  const DEV_MATRAS = { "ा":"aa","ि":"i","ी":"ee","ु":"u","ू":"oo","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au" };

  const $ = (selector) => document.querySelector(selector);
  const playerLoading = $("#playerLoading");
  const videoUrl = $("#videoUrl");
  const voiceStatus = $("#voiceStatus");
  const statusText = $("#statusText");
  const voiceInstruction = $("#voiceInstruction");
  const micButton = $("#micButton");
  const feedbackCard = $("#feedbackCard");
  const feedbackText = $("#feedbackText");
  const feedbackCaption = $("#feedbackCaption");
  const candidatePanel = $("#candidatePanel");
  const matchOptions = $("#matchOptions");
  const matchChips = $("#matchChips");
  const transcriptList = $("#transcriptList");
  const transcriptEmpty = $("#transcriptEmpty");
  const transcriptNote = $("#transcriptNote");
  const transcriptSubhead = $("#transcriptSubhead");
  const drawerState = $("#drawerState");
  const segmentCount = $("#segmentCount");

  let player = null;
  let playerReady = false;
  let currentDemo = "song";
  let currentVideoId = DEMOS.song.id;
  let currentSegments = DEMOS.song.segments.slice().sort((a, b) => a.start - b.start);
  let currentCategory = DEMOS.song.category;
  let recognition = null;
  let silenceTimer = null;
  let speechTimeout = null;
  let recognizedText = "";
  let recognizedConfidence = null;
  let hadSpeech = false;
  let finishingRecognition = false;
  let listeningPlayback = { volume: 100, wasPlaying: false };
  let currentMatches = [];
  let matchPosition = 0;
  let lastMatchedIndex = -1;
  let lastJumpedIndex = -1;
  let lastHeard = "";
  let sourceHasCustomCaptions = false;

  function updateDuration() {
    if (!playerReady || !player || typeof player.getDuration !== "function") return;
    const duration = player.getDuration();
    if (duration > 0) $("#videoDuration").textContent = formatTime(duration, duration >= 3600);
  }

  function loadVideo(videoId, demoKey = null, title = "YouTube video") {
    currentVideoId = videoId;
    currentDemo = demoKey;
    sourceHasCustomCaptions = false;
    if (demoKey) {
      const demo = DEMOS[demoKey];
      currentSegments = demo.segments.slice().sort((a, b) => a.start - b.start);
      currentCategory = demo.category;
      $("#videoTitle").textContent = demo.title;
      $("#videoCategory").textContent = demo.category;
      $("#videoDuration").textContent = demo.duration;
      $("#videoSourceNote").textContent = "Demo transcript ready";
      $("#transcriptNote").hidden = false;
      videoUrl.value = `https://www.youtube.com/watch?v=${videoId}`;
    } else {
      currentSegments = [];
      currentCategory = "CUSTOM VIDEO";
      $("#videoTitle").textContent = title;
      $("#videoCategory").textContent = "CUSTOM VIDEO";
      $("#videoDuration").textContent = "—";
      $("#videoSourceNote").textContent = "Add captions to enable voice search";
      $("#transcriptNote").hidden = true;
      videoUrl.value = `https://www.youtube.com/watch?v=${videoId}`;
    }
    clearMatchState();
    renderTranscript();
    if (playerReady && player) {
      playerLoading.classList.remove("loaded");
      player.cueVideoById({ videoId, startSeconds: 0 });
      window.setTimeout(() => playerLoading.classList.add("loaded"), 850);
    }
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      onYouTubeIframeAPIReady();
      return;
    }
    window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
    if (player) return;
    player = new window.YT.Player("youtubePlayer", {
      width: "100%",
      height: "100%",
      videoId: currentVideoId,
      playerVars: {
        autoplay: 0,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          playerReady = true;
          playerLoading.classList.add("loaded");
          player.setVolume(100);
          if (statusText.textContent === "Connecting to YouTube…") setStatus("ready", "Tap to speak", "Say a lyric, phrase, or timestamp to find it.");
          updateDuration();
          window.setInterval(updateClockAndTranscript, 500);
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            $("#videoSourceNote").textContent = sourceHasCustomCaptions ? "Your caption index is ready" : (currentDemo ? "Demo transcript ready" : "Add captions to enable voice search");
            updateDuration();
          }
        },
        onError: () => {
          playerLoading.classList.add("loaded");
          $("#videoSourceNote").textContent = "This video may not allow embedded playback";
        }
      }
    });
  };

  function updateClockAndTranscript() {
    if (!playerReady || !player) return;
    updateDuration();
    renderTranscript(false);
  }

  function renderTranscript(rebuild = true) {
    segmentCount.textContent = `${currentSegments.length} ${currentSegments.length === 1 ? "moment" : "moments"}`;
    transcriptEmpty.hidden = currentSegments.length > 0;
    transcriptList.hidden = currentSegments.length === 0;
    drawerState.textContent = currentSegments.length ? "INDEXED" : "NEEDS CAPTIONS";
    transcriptSubhead.textContent = currentSegments.length ? "Jump to a line, or find it by voice." : "Add captions to create a searchable voice index.";
    if (rebuild) {
      transcriptList.innerHTML = "";
      const fragment = document.createDocumentFragment();
      currentSegments.forEach((segment, index) => {
        const row = document.createElement("div");
        row.className = "transcript-line";
        row.dataset.index = String(index);
        const time = document.createElement("button");
        time.className = "timestamp-button";
        time.type = "button";
        time.textContent = formatTime(segment.start);
        time.setAttribute("aria-label", `Jump to ${formatTime(segment.start)}`);
        time.addEventListener("click", () => seekFromTranscript(index));
        const caption = document.createElement("span");
        caption.className = "caption-text";
        caption.textContent = segment.text;
        const tag = document.createElement("span");
        tag.className = "line-tag";
        tag.textContent = segment.tag || "CAPTION";
        const badge = document.createElement("button");
        badge.className = "jump-badge";
        badge.type = "button";
        badge.textContent = `Jumped to ${formatTime(Math.max(0, segment.start - 1))}`;
        badge.hidden = lastJumpedIndex !== index;
        badge.setAttribute("aria-label", `Replay this line from ${formatTime(Math.max(0, segment.start - 1))}`);
        badge.addEventListener("click", () => jumpTo(Math.max(0, segment.start - 1), { index, confirm: badge.textContent }));
        row.append(time, caption, tag, badge);
        fragment.appendChild(row);
      });
      transcriptList.appendChild(fragment);
    }
    const currentTime = getCurrentTime();
    let activeIndex = -1;
    for (let i = 0; i < currentSegments.length; i += 1) {
      if (currentTime >= currentSegments[i].start) activeIndex = i;
      else break;
    }
    transcriptList.querySelectorAll(".transcript-line").forEach((row, index) => {
      row.classList.toggle("active", index === activeIndex);
      row.classList.toggle("matched", index === lastMatchedIndex);
      const badge = row.querySelector(".jump-badge");
      const button = row.querySelector(".timestamp-button");
      if (badge) badge.hidden = lastJumpedIndex !== index;
      if (button) button.classList.toggle("jumped", lastJumpedIndex === index);
    });
    if (activeIndex >= 0) {
      const activeRow = transcriptList.querySelector(`[data-index="${activeIndex}"]`);
      if (activeRow && document.activeElement !== activeRow && currentTime < currentSegments[activeIndex].start + 0.8) {
        activeRow.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }

  function clearMatchState() {
    currentMatches = [];
    matchPosition = 0;
    lastMatchedIndex = -1;
    lastJumpedIndex = -1;
    candidatePanel.hidden = true;
    candidatePanel.innerHTML = "";
    matchOptions.hidden = true;
    matchChips.innerHTML = "";
    feedbackCard.hidden = true;
  }

  function parseYouTubeId(value) {
    try {
      const url = new URL(value.trim());
      const host = url.hostname.replace(/^www\./, "").toLowerCase();
      let id = null;
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || null;
      else if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtube-nocookie.com") {
        if (url.searchParams.get("v")) id = url.searchParams.get("v");
        else {
          const parts = url.pathname.split("/").filter(Boolean);
          if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] || null;
        }
      }
      if (id) return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      return null;
    } catch {
      return null;
    }
  }

  function formatTime(seconds, showHours = false) {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    if (h > 0 || showHours) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function spokenTime(seconds) {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const rest = safe % 60;
    return hours ? `${hours} hour ${minutes} minute ${rest} second` : `${minutes} minute ${rest} second`;
  }

  function getCurrentTime() {
    if (!playerReady || !player || typeof player.getCurrentTime !== "function") return 0;
    return Number(player.getCurrentTime()) || 0;
  }

  function seekFromTranscript(index) {
    const segment = currentSegments[index];
    if (!segment) return;
    currentMatches = [];
    matchOptions.hidden = true;
    lastMatchedIndex = index;
    jumpTo(segment.start, { index, seekOffset: false, confirm: `Jumped to ${formatTime(segment.start)}` });
  }

  function jumpTo(seconds, { index = -1, seekOffset = false, confirm = null, speech = null, announceMatches = false } = {}) {
    const target = Math.max(0, Number(seconds) || 0);
    if (playerReady && player) {
      player.setVolume(100);
      player.unMute();
      player.seekTo(target, true);
      player.playVideo();
    }
    if (index >= 0) {
      lastMatchedIndex = index;
      lastJumpedIndex = index;
    } else {
      lastMatchedIndex = -1;
      lastJumpedIndex = -1;
    }
    const timeText = formatTime(target);
    setStatus("playing", `Playing from ${timeText}`, "Say another phrase, or try “next match”.");
    const hasMany = announceMatches && currentMatches.length > 1;
    showFeedback("FOUND YOUR MOMENT", hasMany ? nativeMatchPrompt(currentMatches.length) : nativeJumpPrompt(target), true);
    if (speech) speak(speech);
    else speak(hasMany ? nativeMatchPrompt(currentMatches.length) : nativeJumpPrompt(target));
    renderTranscript();
  }

  function jumpToRelative(delta) {
    const target = Math.max(0, getCurrentTime() + delta);
    if (playerReady && player) {
      player.setVolume(100);
      player.unMute();
      player.seekTo(target, true);
      player.playVideo();
    }
    setStatus("playing", `Playing from ${formatTime(target)}`, "Your video moved by the time you asked for.");
    showFeedback("MOVED IN YOUR VIDEO", `Jumped to ${formatTime(target)}`, true);
    speak(`Theek hai, ${spokenTime(target)} par.`);
    renderTranscript();
  }

  function speak(message) {
    if (!("speechSynthesis" in window) || !message) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = $("#languageSelect").value || "hi-IN";
    utterance.rate = 0.96;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  function nativeJumpPrompt(seconds) {
    const language = $("#languageSelect").value;
    if (language === "en-IN") return `Jumping to ${formatTime(seconds)}.`;
    if (language === "mr-IN") return `${formatTime(seconds)} पासून सुरू करत आहे.`;
    if (language === "bn-IN") return `${formatTime(seconds)} থেকে চালু করছি।`;
    return `${spokenTime(seconds)} par chala raha hoon.`;
  }

  function nativeMatchPrompt(count) {
    if ($("#languageSelect").value === "hi-IN") return `${count} matches mile. “Next match” bolkar agla suna ja sakta hai.`;
    return `${count} matches found. Say “next match” to go to another.`;
  }

  function nativeUnclearPrompt() {
    const language = $("#languageSelect").value;
    if (language === "en-IN") return "Couldn't hear clearly. Please move a little closer and try again.";
    if (language === "mr-IN") return "आवाज स्पष्ट आला नाही, माइकजवळ येऊन पुन्हा बोला.";
    if (language === "bn-IN") return "কথা পরিষ্কার শোনা যায়নি, একটু কাছে এসে আবার বলুন।";
    return "Awaaz clear nahi aayi, thoda paas se phir boliye.";
  }

  function nativeNoMatchPrompt() {
    const language = $("#languageSelect").value;
    if (language === "en-IN") return "No exact line match. Try saying a timestamp, like 2 minutes 30 seconds.";
    if (language === "mr-IN") return "या ओळीचा अचूक मेळ सापडला नाही. दोन मिनिटे तीस सेकंद असा वेळ सांगा.";
    if (language === "bn-IN") return "এই লাইনের সঠিক মিল মেলেনি। দুই মিনিট ত্রিশ সেকেন্ডের মতো একটি সময় বলুন।";
    return "Is line ka exact match nahi mila, aap seedha time bol sakte hain, jaise do minute tees second par jao.";
  }

  function setStatus(state, text, instruction) {
    voiceStatus.dataset.state = state;
    statusText.textContent = text;
    if (instruction) voiceInstruction.textContent = instruction;
    const active = state === "listening";
    micButton.dataset.active = active ? "true" : "false";
    micButton.setAttribute("aria-label", active ? "Stop speaking" : "Start speaking");
  }

  function showFeedback(caption, text, autoHide = false) {
    feedbackCaption.textContent = caption;
    feedbackText.textContent = text;
    feedbackCard.hidden = false;
    window.clearTimeout(feedbackCard.hideTimer);
    if (autoHide) feedbackCard.hideTimer = window.setTimeout(() => { feedbackCard.hidden = true; }, 5200);
  }

  function transliterateHindiWord(word) {
    const chars = Array.from(word);
    let result = "";
    for (let i = 0; i < chars.length; i += 1) {
      const char = chars[i];
      if (DEV_CONSONANTS[char]) {
        result += DEV_CONSONANTS[char];
        const next = chars[i + 1];
        if (next === "्") i += 1;
        else if (DEV_MATRAS[next]) { result += DEV_MATRAS[next]; i += 1; }
        else if (next === "़") i += 1;
        else result += "a";
      } else if (DEV_VOWELS[char]) result += DEV_VOWELS[char];
      else if (char === "ं" || char === "ँ") result += "n";
      else if (char === "ः") result += "h";
      else if (char === "़" || char === "्") continue;
      else result += char;
    }
    // Hindi commonly drops the final inherent schwa in speech: मिनट → minat.
    return result.replace(/(?<!a)a$/, "");
  }

  function normalizeText(value) {
    let result = String(value || "").normalize("NFC").toLowerCase()
      .replace(/[०-९]/g, (digit) => String("०१२३४५६७८९".indexOf(digit)))
      .replace(/[\u0900-\u097f]+/g, transliterateHindiWord);
    return result.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "").replace(/[^a-z0-9\s:.-]/g, " ").replace(/\s+/g, " ").trim()
      .replace(/\bmin(?:at|uta|it|ut|ata)\b/g, "minute")
      .replace(/\bsek(?:and|anda|nd|and)\b/g, "second");
  }

  function phoneticToken(token) {
    return token.toLowerCase()
      .replace(/ph/g, "f").replace(/bh/g, "b").replace(/dh/g, "d").replace(/gh/g, "g")
      .replace(/kh/g, "k").replace(/chh?/g, "c").replace(/sh/g, "s").replace(/th/g, "t")
      .replace(/zh/g, "j").replace(/q/g, "k").replace(/w/g, "v").replace(/z/g, "j")
      .replace(/([aeiou])\1+/g, "$1").replace(/(.)\1+/g, "$1");
  }

  function wordTokens(value, includeStops = false) {
    return normalizeText(value).replace(/\b\d+:\d+\b/g, " ").split(/[^a-z0-9]+/)
      .filter((word) => word.length > 1 && (includeStops || !STOP_WORDS.has(word)));
  }

  function bigrams(value) {
    const cleaned = value.replace(/\s/g, "");
    const set = new Set();
    for (let i = 0; i < cleaned.length - 1; i += 1) set.add(cleaned.slice(i, i + 2));
    return set;
  }

  function diceCoefficient(a, b) {
    const left = bigrams(a);
    const right = bigrams(b);
    if (!left.size || !right.size) return 0;
    let shared = 0;
    left.forEach((pair) => { if (right.has(pair)) shared += 1; });
    return (2 * shared) / (left.size + right.size);
  }

  function tokenSimilarity(a, b) {
    const aa = phoneticToken(a);
    const bb = phoneticToken(b);
    if (aa === bb) return 1;
    return diceCoefficient(aa, bb);
  }

  function scoreSegment(query, segment) {
    const queryTokens = wordTokens(query);
    const text = `${segment.text} ${segment.keywords || ""}`;
    const targetTokens = wordTokens(text, true);
    if (!queryTokens.length || !targetTokens.length) return 0;
    let covered = 0;
    let exactCovered = 0;
    let matchedTarget = 0;
    queryTokens.forEach((queryToken) => {
      const best = targetTokens.reduce((score, targetToken) => Math.max(score, tokenSimilarity(queryToken, targetToken)), 0);
      if (best >= 0.74) {
        covered += best >= 0.91 ? 1 : 0.72;
        if (best >= 0.91) exactCovered += 1;
      }
    });
    targetTokens.forEach((targetToken) => {
      const best = queryTokens.reduce((score, queryToken) => Math.max(score, tokenSimilarity(queryToken, targetToken)), 0);
      if (best >= 0.74) matchedTarget += 1;
    });
    const coverage = covered / queryTokens.length;
    const precision = matchedTarget / Math.max(1, targetTokens.length);
    const queryText = queryTokens.map(phoneticToken).join(" ");
    const targetText = targetTokens.map(phoneticToken).join(" ");
    const sequence = Math.max(diceCoefficient(queryText, targetText), diceCoefficient(queryText, phoneticToken(normalizeText(segment.text))));
    const score = Math.min(1, coverage * 0.66 + precision * 0.12 + sequence * 0.22);
    return exactCovered === queryTokens.length ? Math.max(score, 0.81) : score;
  }

  function parseNumber(value) {
    const normalized = normalizeText(value).replace(/[.,]/g, " ").trim();
    if (/^\d+$/.test(normalized)) return Number(normalized);
    const parts = normalized.split(/\s+/);
    let total = 0;
    let found = false;
    parts.forEach((part) => {
      if (/^\d+$/.test(part)) { total += Number(part); found = true; }
      else if (HINDI_NUMBERS[part] !== undefined) { total += HINDI_NUMBERS[part]; found = true; }
    });
    return found ? total : null;
  }

  function parseTimestampCommand(raw) {
    const text = normalizeText(raw);
    const colon = text.match(/\b(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\b/);
    if (colon) {
      const first = Number(colon[1]);
      const second = Number(colon[2]);
      const third = colon[3] ? Number(colon[3]) : null;
      return { type: "absolute", seconds: third === null ? first * 60 + second : first * 3600 + second * 60 + third };
    }
    const relative = /\b(back|backward|behind|peeche|piche|peechhe|piichhe|pichhe|rewind|minus)\b/.test(text);
    const after = text.match(/\b([a-z]+|\d+)\s+minutes?\s+after\s+([a-z]+|\d+)\b/);
    if (after) {
      const minutes = parseNumber(after[1]);
      const hours = parseNumber(after[2]);
      if (minutes !== null && hours !== null) return { type: "absolute", seconds: hours * 3600 + minutes * 60 };
    }
    const saw = text.match(/\b(?:sawa|sava|savaa|saava)\s+([a-z]+|\d+)\s*(?:minutes?|mins?|minute|min)\b/);
    if (saw) {
      const minutes = parseNumber(saw[1]);
      if (minutes !== null) return { type: "absolute", seconds: minutes * 60 + 15 };
    }
    const dedh = /\bdedh\s*(?:minutes?|minute|min)\b/.test(text);
    if (dedh) return { type: "absolute", seconds: 90 };
    const dhai = /\bdhai\s*(?:minutes?|minute|min)\b/.test(text);
    if (dhai) return { type: "absolute", seconds: 150 };
    const minuteMatch = text.match(/\b([a-z]+(?:\s+[a-z]+)?|\d+)\s*(?:minutes?|mins?|minute|min)\b/);
    const secondMatch = text.match(/\b([a-z]+|\d+)\s*(?:seconds?|secs?|second|sec)\b/);
    const hourMatch = text.match(/\b([a-z]+|\d+)\s*(?:hours?|hrs?|ghante|ghanta|hour)\b/);
    let seconds = 0;
    let hasTime = false;
    if (hourMatch) {
      const hours = parseNumber(hourMatch[1]);
      if (hours !== null) { seconds += hours * 3600; hasTime = true; }
    }
    if (minuteMatch) {
      const minutes = parseNumber(minuteMatch[1]);
      if (minutes !== null) { seconds += minutes * 60; hasTime = true; }
    }
    if (secondMatch) {
      const secs = parseNumber(secondMatch[1]);
      if (secs !== null) { seconds += secs; hasTime = true; }
    }
    if (!hasTime) return null;
    return relative ? { type: "relative", seconds: -seconds } : { type: "absolute", seconds };
  }

  function classifyIntent(text) {
    const normalized = normalizeText(text);
    if (/\b(next match|next one|agla match|agle match|dusra match)\b/.test(normalized)) return { type: "next" };
    if (/\b(repeat|play again|dobara|phir se|ek baar aur|again)\b/.test(normalized)) return { type: "repeat" };
    if (/\b(pause|ruk|roko|stop)\b/.test(normalized)) return { type: "pause" };
    const timestamp = parseTimestampCommand(text);
    if (timestamp) return { type: "timestamp", ...timestamp };
    if (wordTokens(normalized).length === 0 && /\b(resume|continue|play video|play|chalao|play karo)\b/.test(normalized)) return { type: "resume" };
    return { type: "search" };
  }

  function startListening() {
    if (!playerReady) {
      setStatus("finding", "Connecting to YouTube…", "Give the player a moment, then tap the mic again.");
      return;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setStatus("error", "Voice search isn't available here", "Try Chrome or Edge with microphone access to use voice search.");
      showFeedback("MICROPHONE SUPPORT", "Voice search needs a browser with speech recognition.");
      return;
    }
    if (!window.isSecureContext) {
      setStatus("error", "Microphone access needs a secure page", "Open SunKePlay over HTTPS, then allow microphone access.");
      return;
    }
    recognizedText = "";
    recognizedConfidence = null;
    lastHeard = "";
    hadSpeech = false;
    finishingRecognition = false;
    currentMatches = [];
    candidatePanel.hidden = true;
    matchOptions.hidden = true;
    feedbackCard.hidden = true;
    listeningPlayback = {
      volume: playerReady && player ? player.getVolume() : 100,
      wasPlaying: playerReady && player && player.getPlayerState() === window.YT.PlayerState.PLAYING
    };
    if (playerReady && player) player.setVolume(Math.min(15, listeningPlayback.volume));
    recognition = new Recognition();
    recognition.lang = $("#languageSelect").value || "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 4;
    recognition.onstart = () => {
      setStatus("listening", "Listening…", "Listening for a lyric, phrase, or timestamp. Say it normally.");
      window.clearTimeout(speechTimeout);
      speechTimeout = window.setTimeout(() => {
        if (!hadSpeech && recognition) recognition.stop();
      }, 12000);
    };
    recognition.onspeechstart = () => {
      hadSpeech = true;
      armSilenceCutoff();
    };
    recognition.onresult = (event) => {
      let finalSeen = false;
      for (let i = 0; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          finalSeen = true;
          const confidence = Number(event.results[i][0].confidence);
          if (confidence > 0) recognizedConfidence = confidence;
        }
      }
      const transcript = Array.from(event.results).map((result) => result[0].transcript).join(" ").trim();
      if (transcript) {
        hadSpeech = true;
        recognizedText = transcript;
        statusText.textContent = transcript;
        armSilenceCutoff();
      }
      if (finalSeen && transcript) armSilenceCutoff();
    };
    recognition.onspeechend = armSilenceCutoff;
    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        finishingRecognition = true;
        cleanupListening(true);
        setStatus("error", "Allow microphone access to speak", "Your browser blocked microphone access. Allow it, then tap the mic again.");
        showFeedback("MICROPHONE ACCESS", "Allow microphone access in your browser to use voice search.");
      } else if (event.error !== "no-speech" && event.error !== "aborted") {
        finishingRecognition = true;
        cleanupListening(true);
        handleUnclearSpeech();
      }
    };
    recognition.onend = () => {
      window.clearTimeout(speechTimeout);
      if (finishingRecognition) return;
      finishingRecognition = true;
      if (recognizedText.trim()) processCommand(recognizedText.trim());
      else handleUnclearSpeech();
    };
    setStatus("listening", "Listening…", "Speak normally. Video audio is turned down while the mic is active.");
    try {
      recognition.start();
    } catch (error) {
      finishingRecognition = true;
      cleanupListening(true);
      setStatus("error", "Microphone couldn't start", "Check microphone access and tap the mic again.");
    }
  }

  function armSilenceCutoff() {
    window.clearTimeout(silenceTimer);
    silenceTimer = window.setTimeout(() => {
      if (recognition && voiceStatus.dataset.state === "listening") {
        recognition.stop();
      }
    }, 1500);
  }

  function stopListening() {
    if (!recognition) return;
    window.clearTimeout(silenceTimer);
    finishingRecognition = false;
    recognition.stop();
  }

  function cleanupListening(restoreVolume) {
    window.clearTimeout(silenceTimer);
    window.clearTimeout(speechTimeout);
    if (restoreVolume && playerReady && player) {
      player.setVolume(listeningPlayback.volume);
      if (!listeningPlayback.wasPlaying) player.pauseVideo();
    }
    recognition = null;
    micButton.dataset.active = "false";
  }

  function handleUnclearSpeech() {
    cleanupListening(true);
    const prompt = nativeUnclearPrompt();
    setStatus("error", "Couldn't hear clearly", prompt);
    showFeedback("TRY AGAIN", prompt);
    speak(prompt);
  }

  function processCommand(text) {
    cleanupListening(true);
    lastHeard = text;
    setStatus("finding", "Finding moment…", `Heard: “${text}”`);
    window.setTimeout(() => {
      const intent = classifyIntent(text);
      if (intent.type === "pause") {
        if (playerReady && player) player.pauseVideo();
        setStatus("ready", "Paused", "Say “play” to resume, or say a phrase to find another moment.");
        showFeedback("PAUSED", "Video paused.", true);
        return;
      }
      if (intent.type === "resume") {
        if (playerReady && player) { player.setVolume(100); player.unMute(); player.playVideo(); }
        setStatus("playing", "Playing", "Say a phrase or timestamp whenever you want to jump.");
        showFeedback("VIDEO RESUMED", "Picking up where you left off.", true);
        return;
      }
      if (intent.type === "timestamp") {
        if (intent.type === "relative") jumpToRelative(intent.seconds);
        else jumpTo(intent.seconds, { confirm: `Jumped to ${formatTime(intent.seconds)}` });
        return;
      }
      if (intent.type === "repeat") {
        if (lastMatchedIndex >= 0 && currentSegments[lastMatchedIndex]) {
          const segment = currentSegments[lastMatchedIndex];
          jumpTo(Math.max(0, segment.start - 1), { index: lastMatchedIndex, confirm: `Repeating from ${formatTime(Math.max(0, segment.start - 1))}`, speech: "Wohi line phir se chala raha hoon." });
        } else if (lastHeard && currentSegments.length) searchTranscript(lastHeard);
        else noMatch();
        return;
      }
      if (intent.type === "next") {
        if (currentMatches.length > 1) {
          matchPosition = (matchPosition + 1) % currentMatches.length;
          const match = currentMatches[matchPosition];
          const index = match.index;
          jumpTo(Math.max(0, currentSegments[index].start - 1), { index, confirm: `Jumped to ${formatTime(Math.max(0, currentSegments[index].start - 1))}` });
          renderMatchChips();
        } else showFeedback("NO OTHER MOMENTS", "Say a lyric or phrase first to find matching moments.");
        return;
      }
      searchTranscript(text);
    }, 320);
  }

  function renderMatchChips() {
    matchChips.innerHTML = "";
    currentMatches.forEach((match, position) => {
      const chip = document.createElement("button");
      chip.className = "match-chip";
      chip.type = "button";
      chip.textContent = formatTime(Math.max(0, currentSegments[match.index].start - 1));
      chip.setAttribute("aria-label", `Jump to match ${position + 1} at ${chip.textContent}`);
      if (position === matchPosition) chip.setAttribute("aria-current", "true");
      chip.addEventListener("click", () => {
        matchPosition = position;
        const index = match.index;
        jumpTo(Math.max(0, currentSegments[index].start - 1), { index, confirm: `Jumped to ${formatTime(Math.max(0, currentSegments[index].start - 1))}` });
        renderMatchChips();
      });
      matchChips.appendChild(chip);
    });
    matchOptions.hidden = currentMatches.length < 2;
  }

  function searchTranscript(text) {
    if (!currentSegments.length) {
      setStatus("error", "No transcript index for this video", "Add captions, or say a timestamp to jump directly.");
      showFeedback("TRANSCRIPT NEEDED", "Add a VTT/SRT caption file, or say a timestamp.");
      speak(nativeNoMatchPrompt());
      return;
    }
    const ranked = currentSegments.map((segment, index) => ({ index, score: scoreSegment(text, segment) }))
      .sort((a, b) => b.score - a.score);
    const best = ranked[0];
    if (!best || best.score < 0.5) {
      const contentWords = wordTokens(text);
      if (!contentWords.length || (recognizedConfidence !== null && recognizedConfidence < 0.38)) handleUnclearSpeech();
      else noMatch();
      return;
    }
    if (best.score <= 0.75) {
      showCandidates(ranked.slice(0, 2));
      return;
    }
    currentMatches = ranked.filter((item) => item.score >= Math.max(0.76, best.score - 0.12));
    matchPosition = 0;
    const first = currentMatches[0];
    const target = Math.max(0, currentSegments[first.index].start - 1);
    const timestamp = formatTime(target);
    const confirm = currentMatches.length > 1 ? `Jumped to ${timestamp} · ${currentMatches.length} matches` : `Jumped to ${timestamp}`;
    const speech = currentMatches.length > 1 ? nativeMatchPrompt(currentMatches.length) : nativeJumpPrompt(target);
    jumpTo(target, { index: first.index, confirm, speech, announceMatches: currentMatches.length > 1 });
    renderMatchChips();
  }

  function showCandidates(candidates) {
    cleanupListening(true);
    setStatus("finding", "A couple of moments sound close", "Did you mean one of these? Tap a timestamp to jump there.");
    candidatePanel.innerHTML = "";
    const title = document.createElement("p");
    title.className = "candidate-title";
    title.textContent = `Did you mean ${candidates.map((item) => formatTime(Math.max(0, currentSegments[item.index].start - 1))).join(" or ")}?`;
    candidatePanel.appendChild(title);
    candidates.forEach((match) => {
      const segment = currentSegments[match.index];
      const button = document.createElement("button");
      button.className = "candidate-row";
      button.type = "button";
      const time = document.createElement("span");
      time.className = "candidate-time";
      time.textContent = formatTime(Math.max(0, segment.start - 1));
      const excerpt = document.createElement("span");
      excerpt.className = "candidate-excerpt";
      excerpt.textContent = segment.text;
      button.append(time, excerpt);
      button.addEventListener("click", () => {
        currentMatches = [match];
        matchPosition = 0;
        jumpTo(Math.max(0, segment.start - 1), { index: match.index, confirm: `Jumped to ${time.textContent}` });
      });
      candidatePanel.appendChild(button);
    });
    candidatePanel.hidden = false;
    showFeedback("CLOSE MATCH", "Did you mean one of these moments?");
    speak(title.textContent);
  }

  function noMatch() {
    cleanupListening(true);
    const prompt = nativeNoMatchPrompt();
    setStatus("error", "No exact lyric match", prompt);
    showFeedback("NO EXACT MATCH", prompt);
    speak(prompt);
  }

  function parseCaptionFile(text) {
    const cleaned = String(text || "").replace(/^\uFEFF/, "").replace(/\r/g, "");
    const blocks = cleaned.split(/\n\s*\n/);
    const segments = [];
    const timePattern = /(?:(\d{1,2}):)?(\d{1,2}):(\d{2})[,.](\d{1,3})\s*-->\s*(?:(?:\d{1,2}):)?\d{1,2}:\d{2}[,.]\d{1,3}/;
    blocks.forEach((block) => {
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      const timeIndex = lines.findIndex((line) => timePattern.test(line));
      if (timeIndex < 0) return;
      const match = lines[timeIndex].match(timePattern);
      if (!match) return;
      const hours = Number(match[1] || 0);
      const minutes = Number(match[2]);
      const seconds = Number(match[3]);
      const millis = Number(String(match[4]).padEnd(3, "0"));
      const start = hours * 3600 + minutes * 60 + seconds + millis / 1000;
      const caption = lines.slice(timeIndex + 1).join(" ").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&#39;/g, "'").trim();
      if (caption) segments.push({ start, end: start + 4, text: caption, keywords: "", tag: "CAPTION" });
    });
    return segments.sort((a, b) => a.start - b.start);
  }

  function handleCaptionUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const segments = parseCaptionFile(reader.result);
      if (!segments.length) {
        showFeedback("CAPTIONS NOT READ", "This file needs timestamped VTT or SRT captions.");
        return;
      }
      currentSegments = segments;
      sourceHasCustomCaptions = true;
      currentDemo = null;
      currentCategory = "CAPTIONS ADDED";
      $("#videoCategory").textContent = currentCategory;
      $("#videoSourceNote").textContent = `${segments.length} caption moments loaded`;
      $("#transcriptNote").hidden = true;
      clearMatchState();
      renderTranscript();
      showFeedback("CAPTIONS INDEXED", `${segments.length} timestamped moments are ready to search.`, true);
      $("#transcriptDrawer").open = true;
    };
    reader.onerror = () => showFeedback("FILE NOT READ", "Try selecting the VTT or SRT file again.");
    reader.readAsText(file);
    event.target.value = "";
  }

  function handleVideoSubmit(event) {
    event.preventDefault();
    const id = parseYouTubeId(videoUrl.value);
    if (!id) {
      setStatus("error", "That link doesn't look like YouTube", "Paste a youtube.com or youtu.be link to load a video.");
      showFeedback("CHECK THE VIDEO LINK", "Paste a YouTube link, then load it again.");
      return;
    }
    const demoKey = Object.keys(DEMOS).find((key) => DEMOS[key].id === id) || null;
    const title = demoKey ? DEMOS[demoKey].title : "Your YouTube video";
    loadVideo(id, demoKey, title);
    document.querySelectorAll(".demo-button").forEach((button) => button.classList.toggle("selected", button.dataset.demo === demoKey));
    setStatus("ready", "Video loaded", demoKey ? "Say a lyric, phrase, or timestamp to find it." : "Add a .VTT or .SRT caption file to search this video by voice.");
  }

  function handleDemoClick(event) {
    const button = event.target.closest("[data-demo]");
    if (!button) return;
    document.querySelectorAll(".demo-button").forEach((item) => item.classList.toggle("selected", item === button));
    const demo = DEMOS[button.dataset.demo];
    loadVideo(demo.id, button.dataset.demo, demo.title);
    setStatus("ready", "Demo ready", "Say a lyric, phrase, or timestamp to find it.");
  }

  micButton.addEventListener("click", () => {
    if (voiceStatus.dataset.state === "listening") stopListening();
    else startListening();
  });
  $("#videoForm").addEventListener("submit", handleVideoSubmit);
  $(".demo-buttons").addEventListener("click", handleDemoClick);
  $("#captionFile").addEventListener("change", handleCaptionUpload);
  $("#feedbackClose").addEventListener("click", () => { feedbackCard.hidden = true; });
  document.addEventListener("keydown", (event) => {
    if (event.code !== "Space" || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName))) return;
    event.preventDefault();
    if (voiceStatus.dataset.state === "listening") stopListening();
    else startListening();
  });

  renderTranscript();
  loadYouTubeAPI();
})();
