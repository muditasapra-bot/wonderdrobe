// WonderDrobe Main Interactive Controller
(function () {
  const {
    STORY_SCENES,
    PROFESSIONS,
    FRIENDS,
    STORY_TIME_TALES,
    DISCOVERY_ITEMS,
    PRODUCT_HOTSPOTS,
    PARENT_FAQS
  } = window.WonderDrobe.DATA;

  const {
    renderHeroDuoMarkup,
    renderStorySceneMarkup,
    renderCharacterAdventureMarkup,
    renderCustomStoryMarkup,
    renderColouringSheetSVG
  } = window.WonderDrobe.ILLUSTRATIONS;

  const audioEngine = window.WonderDrobe.audioEngine;

  /* ======================================================
     1. RESPONSIVE SITE NAVIGATION
     ====================================================== */
  function initResponsiveNav() {
    const header = document.getElementById("site-header");
    const inner = document.getElementById("header-inner");
    const menu = document.getElementById("site-menu");
    const navLinks = Array.from(menu.querySelectorAll("a[data-nav]"));

    let lastMeasuredNarrowWidth = 0;

    function updateNavLayout() {
      const wasOpen = !header.classList.contains("is-wide") && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastMeasuredNarrowWidth = inner.clientWidth;
        if (wasOpen) {
          try { menu.showPopover(); } catch { /* ignore */ }
        }
      } else {
        lastMeasuredNarrowWidth = 0;
      }

      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        const isWide = header.classList.contains("is-wide");
        if (isWide || inner.clientWidth > lastMeasuredNarrowWidth + 8) {
          updateNavLayout();
        }
      });
      ro.observe(inner);
      ro.observe(menu);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavLayout);
    }
    updateNavLayout();

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navLinks.forEach(a => a.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "page");
        if (!header.classList.contains("is-wide") && menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      });
    });
  }

  /* ======================================================
     2. GLOBAL SOUND TOGGLE, STOP BUTTONS & HERO WARDROBE
     ====================================================== */
  function initHeroAndSound() {
    const soundToggle = document.getElementById("global-sound-toggle");
    const soundIcon = document.getElementById("sound-toggle-icon");
    const soundLabel = document.getElementById("sound-toggle-label");
    const headerStopBtn = document.getElementById("header-stop-voice");

    soundToggle.addEventListener("click", () => {
      const next = soundToggle.getAttribute("aria-pressed") !== "true";
      soundToggle.setAttribute("aria-pressed", String(next));
      soundIcon.textContent = next ? "🔊" : "🔇";
      soundLabel.textContent = next ? "Sound: On" : "Sound: Muted";
      audioEngine.setGlobalSound(next);
    });

    headerStopBtn.addEventListener("click", () => audioEngine.stop());

    document.addEventListener("click", e => {
      const stopBtn = e.target.closest(".stop-voice-btn");
      if (stopBtn) {
        audioEngine.stop();
      }
    });

    audioEngine.subscribe(state => {
      const isActive = state === "speaking" || state === "paused";
      headerStopBtn.hidden = !isActive;
      document.querySelectorAll(".stop-voice-btn").forEach(btn => {
        btn.disabled = !isActive;
      });
    });

    const heroDuoStage = document.getElementById("hero-duo-stage");
    if (heroDuoStage) {
      heroDuoStage.innerHTML = renderHeroDuoMarkup();
    }

    const wardrobe = document.getElementById("hero-wardrobe");
    const openBtn = document.getElementById("open-wardrobe-btn");

    function openWardrobeAndEnterStory() {
      const isOpen = wardrobe.classList.toggle("is-open");
      wardrobe.setAttribute("aria-expanded", String(isOpen));
      audioEngine.playChime("wardrobe");

      if (isOpen) {
        setTimeout(() => {
          document.getElementById("our-story").scrollIntoView({ behavior: "smooth" });
        }, 650);
      }
    }

    openBtn.addEventListener("click", () => {
      wardrobe.classList.add("is-open");
      wardrobe.setAttribute("aria-expanded", "true");
      audioEngine.playChime("wardrobe");
      setTimeout(() => {
        document.getElementById("our-story").scrollIntoView({ behavior: "smooth" });
      }, 650);
    });

    wardrobe.addEventListener("click", openWardrobeAndEnterStory);
    wardrobe.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openWardrobeAndEnterStory();
      }
    });

    const heroSpeaker = document.getElementById("hero-speaker-btn");
    const heroCaption = document.getElementById("hero-caption-box");
    const welcomeLine = "Welcome to WonderDrobe! A little wardrobe. A world of dreams! Come along with our little friends and discover who you can be today.";

    heroSpeaker.addEventListener("click", () => {
      heroCaption.textContent = `Caption: "${welcomeLine}"`;
      heroCaption.classList.add("is-visible");
      if (audioEngine.activeButton === heroSpeaker && audioEngine.activeState === "speaking") {
        audioEngine.stop();
      } else {
        audioEngine.speak(welcomeLine, heroSpeaker, { gender: "soft" });
      }
    });
  }

  /* ======================================================
     3. INTERACTIVE 6-SCENE STORYBOARD
     ====================================================== */
  function initStoryboard() {
    let currentIndex = 0;
    let toastTimer = null;

    const progressNav = document.getElementById("story-progress-nav");
    const sceneArt = document.getElementById("story-scene-art");
    const badge = document.getElementById("story-badge");
    const title = document.getElementById("story-scene-title");
    const sentence = document.getElementById("story-scene-sentence");
    const captionText = document.getElementById("story-caption-text");
    const chipsContainer = document.getElementById("story-surprise-chips");
    const surpriseToast = document.getElementById("scene-surprise-toast");

    const playBtn = document.getElementById("story-play-btn");
    const playLabel = document.getElementById("story-play-label");
    const pauseBtn = document.getElementById("story-pause-btn");
    const stopBtn = document.getElementById("story-stop-btn");
    const replayBtn = document.getElementById("story-replay-btn");
    const prevBtn = document.getElementById("story-prev-btn");
    const nextBtn = document.getElementById("story-next-btn");
    const letsPlayBtn = document.getElementById("story-lets-play-btn");

    STORY_SCENES.forEach((sc, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "story-step-btn";
      btn.innerHTML = `<span aria-hidden="true">⭐</span><span>${idx + 1}. ${sc.title}</span>`;
      btn.addEventListener("click", () => goToScene(idx));
      progressNav.appendChild(btn);
    });

    function syncAudioButtons(state) {
      if (state === "speaking") {
        playLabel.textContent = "Playing";
        pauseBtn.disabled = false;
        stopBtn.disabled = false;
      } else if (state === "paused") {
        playLabel.textContent = "Resume";
        pauseBtn.disabled = true;
        stopBtn.disabled = false;
      } else {
        playLabel.textContent = "Listen";
        pauseBtn.disabled = true;
        stopBtn.disabled = true;
      }
    }

    function showSurprise(msg) {
      audioEngine.playChime("sparkle");
      surpriseToast.textContent = msg;
      surpriseToast.classList.add("is-shown");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        surpriseToast.classList.remove("is-shown");
      }, 2600);
    }

    function renderScene() {
      const sc = STORY_SCENES[currentIndex];
      sceneArt.classList.remove("is-turning");
      void sceneArt.offsetWidth;
      sceneArt.classList.add("is-turning");

      sceneArt.innerHTML = renderStorySceneMarkup(sc.id);
      badge.textContent = sc.badge;
      title.textContent = sc.title;
      sentence.textContent = sc.narration;
      captionText.textContent = `Caption: "${sc.narration}"`;

      Array.from(progressNav.children).forEach((btn, idx) => {
        if (idx === currentIndex) {
          btn.setAttribute("aria-current", "step");
        } else {
          btn.removeAttribute("aria-current");
        }
      });

      chipsContainer.innerHTML = "";
      sc.surprises.forEach(item => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "surprise-chip";
        chip.innerHTML = `<span aria-hidden="true">✨</span><span>${item.label}</span>`;
        chip.addEventListener("click", () => showSurprise(item.msg));
        chipsContainer.appendChild(chip);
      });

      prevBtn.disabled = currentIndex === 0;
      const isLast = currentIndex === STORY_SCENES.length - 1;
      nextBtn.hidden = isLast;
      letsPlayBtn.hidden = !isLast;
    }

    function goToScene(idx) {
      audioEngine.stop();
      syncAudioButtons("idle");
      currentIndex = Math.max(0, Math.min(STORY_SCENES.length - 1, idx));
      audioEngine.playChime("page");
      renderScene();
    }

    prevBtn.addEventListener("click", () => goToScene(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToScene(currentIndex + 1));

    playBtn.addEventListener("click", () => {
      const sc = STORY_SCENES[currentIndex];
      if (audioEngine.activeState === "paused" && audioEngine.currentText === sc.narration) {
        audioEngine.resume();
      } else {
        audioEngine.speak(sc.narration, playBtn, { gender: "soft", onStateChange: syncAudioButtons });
      }
    });

    pauseBtn.addEventListener("click", () => audioEngine.pause());
    stopBtn.addEventListener("click", () => {
      audioEngine.stop();
      syncAudioButtons("idle");
    });
    replayBtn.addEventListener("click", () => {
      const sc = STORY_SCENES[currentIndex];
      audioEngine.speak(sc.narration, playBtn, { gender: "soft", onStateChange: syncAudioButtons });
    });

    renderScene();
  }

  /* ======================================================
     4. CHOOSE YOUR ADVENTURE – PROFESSION PLAY
     ====================================================== */
  function initExploreProfessions() {
    const keys = Object.keys(PROFESSIONS);
    let activeProf = "doctor";
    let activeFriend = "milo";

    const cardsEl = document.getElementById("profession-cards");
    const artEl = document.getElementById("adventure-character-art");
    const roleTag = document.getElementById("adventure-role-tag");
    const questionEl = document.getElementById("adventure-question");
    const factEl = document.getElementById("adventure-fact");
    const accessoriesEl = document.getElementById("adventure-accessories");
    const accessoryNote = document.getElementById("accessory-note");
    const captionText = document.getElementById("adventure-caption-text");
    const speakerBtn = document.getElementById("adventure-speaker-btn");
    const tryAnotherBtn = document.getElementById("try-another-adventure-btn");
    const friendButtons = Array.from(document.querySelectorAll("[data-friend-pick]"));

    const cardIcons = {
      doctor: "🩺",
      firefighter: "🚒",
      police: "🚓",
      scientist: "🔬",
      astronaut: "🚀"
    };

    keys.forEach(k => {
      const p = PROFESSIONS[k];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "profession-card";
      btn.dataset.prof = k;
      btn.setAttribute("aria-pressed", String(k === activeProf));
      btn.innerHTML = `
        <span class="profession-icon-badge" style="background:${p.color}; font-size: 2rem;" aria-hidden="true">${cardIcons[k]}</span>
        <span class="profession-card-title">${p.name}</span>
      `;
      btn.addEventListener("click", () => {
        activeProf = k;
        renderAdventure(true);
      });
      cardsEl.appendChild(btn);
    });

    friendButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        activeFriend = btn.dataset.friendPick;
        friendButtons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        renderAdventure(false);
      });
    });

    function renderAdventure(playChime = false) {
      const p = PROFESSIONS[activeProf];
      const friendName = activeFriend === "maya" ? "Maya" : "Milo";

      Array.from(cardsEl.children).forEach(card => {
        card.setAttribute("aria-pressed", String(card.dataset.prof === activeProf));
      });

      artEl.innerHTML = renderCharacterAdventureMarkup(activeFriend, activeProf);
      roleTag.textContent = `${friendName} as a ${p.name}`;
      roleTag.style.background = p.color;
      questionEl.textContent = p.question;
      factEl.innerHTML = `<strong>Fun Fact:</strong> ${p.fact}`;
      captionText.textContent = `Caption: "${p.narration}"`;

      accessoriesEl.innerHTML = "";
      accessoryNote.textContent = p.accessories[0].note;

      p.accessories.forEach((acc, i) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `accessory-pill${i === 0 ? " is-active" : ""}`;
        pill.innerHTML = `<span aria-hidden="true">${acc.icon}</span><span>${acc.name}</span>`;
        pill.addEventListener("click", () => {
          Array.from(accessoriesEl.children).forEach(el => el.classList.remove("is-active"));
          pill.classList.add("is-active");
          accessoryNote.textContent = acc.note;
          audioEngine.playChime("sparkle");
        });
        accessoriesEl.appendChild(pill);
      });

      if (playChime) audioEngine.playChime("success");
    }

    speakerBtn.addEventListener("click", () => {
      const p = PROFESSIONS[activeProf];
      const gender = activeFriend === "maya" ? "female" : "male";
      const friendName = activeFriend === "maya" ? "Maya" : "Milo";
      const line = `Hi, I'm ${friendName}! ${p.narration}`;
      captionText.textContent = `Caption: "${line}"`;
      audioEngine.speak(line, speakerBtn, { gender });
    });

    tryAnotherBtn.addEventListener("click", () => {
      const nextIdx = (keys.indexOf(activeProf) + 1) % keys.length;
      activeProf = keys[nextIdx];
      renderAdventure(true);
    });

    renderAdventure(false);
  }

  /* ======================================================
     5. MEET OUR LITTLE FRIENDS (FLORAL EVERYDAY OUTFIT ONLY)
     ====================================================== */
  function initFriendsSection() {
    const grid = document.getElementById("friends-grid");

    FRIENDS.forEach(friend => {
      const card = document.createElement("article");
      card.className = "friend-card";
      card.innerHTML = `
        <div class="friend-photo-frame">
          <picture>
            <source srcset="${friend.floralPhoto}.webp?v=4" type="image/webp">
            <img
              src="${friend.floralPhoto}.jpg?v=4"
              alt="Real prototype plush doll ${friend.name} in floral everyday outfit"
              width="600"
              height="988"
              loading="lazy"
            >
          </picture>
        </div>
        <div>
          <span class="friend-badge-sticker" style="background:${friend.badgeBg};">⭐ ${friend.badge}</span>
          <h3 style="font-size: var(--text-xl); margin-block-end: 0.45rem;">${friend.name}</h3>
          <p style="font-size: var(--text-sm); color: var(--ink-soft);">${friend.intro}</p>
          <ul class="friend-meta-list">
            <li><strong>Personality:</strong> ${friend.personality}</li>
            <li><strong>Favourite Activity:</strong> ${friend.favourite}</li>
          </ul>
          <div class="story-audio-bar">
            <button type="button" class="speaker-btn" data-friend-greet="${friend.id}" aria-pressed="false">
              <span aria-hidden="true">🔊</span>
              <span>Hear ${friend.name}</span>
              <span class="speaker-waves" aria-hidden="true"><span></span><span></span><span></span></span>
            </button>
            <button type="button" class="stop-voice-btn" aria-label="Stop ${friend.name}'s voice" disabled>
              <span aria-hidden="true">⏹</span>
              <span>Stop</span>
            </button>
          </div>
        </div>
      `;

      const greetBtn = card.querySelector("[data-friend-greet]");
      greetBtn.addEventListener("click", () => {
        audioEngine.speak(friend.greeting, greetBtn, { gender: friend.gender });
      });

      grid.appendChild(card);
    });
  }

  /* ======================================================
     6. LITTLE LEARNING CORNER (4 ACTIVITIES)
     ====================================================== */
  function initLearningCorner() {
    const tabs = Array.from(document.querySelectorAll("#learning-tablist [role='tab']"));
    const panels = Array.from(document.querySelectorAll("#play-learn [role='tabpanel']"));

    function selectTab(tab) {
      tabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
      const targetId = tab.dataset.panel;
      panels.forEach(p => {
        p.hidden = p.id !== targetId;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          selectTab(next);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          selectTab(prev);
        }
      });
    });

    // Activity 1: Story Time
    const storytimeGrid = document.getElementById("storytime-grid");
    STORY_TIME_TALES.forEach(tale => {
      const card = document.createElement("article");
      card.className = "mini-story-card";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="story-chapter-tag" style="background:${tale.tagColor};">${tale.profession}</span>
          <span style="font-size: var(--text-xs); color: var(--ink-muted); font-weight:700;">⏱ ${tale.duration}</span>
        </div>
        <h3 style="font-size: var(--text-lg);">${tale.title}</h3>
        <p style="font-size: var(--text-sm); color: var(--ink-soft);">${tale.text}</p>
        <div class="story-audio-bar">
          <button type="button" class="speaker-btn" aria-pressed="false">
            <span aria-hidden="true">🔊</span>
            <span>Listen to Story</span>
            <span class="speaker-waves" aria-hidden="true"><span></span><span></span><span></span></span>
          </button>
          <button type="button" class="stop-voice-btn" aria-label="Stop story narration" disabled>
            <span aria-hidden="true">⏹</span>
            <span>Stop</span>
          </button>
        </div>
      `;
      const btn = card.querySelector(".speaker-btn");
      btn.addEventListener("click", () => {
        audioEngine.speak(`${tale.title}. ${tale.text}`, btn, { gender: "soft" });
      });
      storytimeGrid.appendChild(card);
    });

    // Activity 2: Colour & Create
    const crayons = [
      { name: "Butter Yellow", hex: "#F2C55C" },
      { name: "Soft Coral", hex: "#E8968B" },
      { name: "Powder Blue", hex: "#8CAED0" },
      { name: "Pastel Pink", hex: "#F2BCC7" },
      { name: "Leafy Green", hex: "#9EB379" },
      { name: "Lavender", hex: "#CBBCE6" },
      { name: "Honey Wood", hex: "#E0B26D" },
      { name: "Paper White", hex: "#FFFFFF" }
    ];
    let activeCrayon = crayons[0].hex;
    let activeSheet = "friends";

    const board = document.getElementById("colouring-board");
    const swatchGrid = document.getElementById("swatch-grid");
    const sheetButtons = Array.from(document.querySelectorAll("[data-sheet]"));

    function renderSheet() {
      board.innerHTML = renderColouringSheetSVG(activeSheet);
      board.querySelectorAll("[data-region]").forEach(el => {
        el.addEventListener("click", () => {
          el.setAttribute("fill", activeCrayon);
          audioEngine.playChime("sparkle");
        });
      });
    }

    crayons.forEach((c, idx) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "swatch-btn";
      sw.style.backgroundColor = c.hex;
      sw.setAttribute("aria-label", c.name);
      sw.setAttribute("aria-pressed", String(idx === 0));
      sw.addEventListener("click", () => {
        activeCrayon = c.hex;
        Array.from(swatchGrid.children).forEach(b => b.setAttribute("aria-pressed", String(b === sw)));
      });
      swatchGrid.appendChild(sw);
    });

    sheetButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        activeSheet = btn.dataset.sheet;
        sheetButtons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        renderSheet();
      });
    });

    document.getElementById("clear-colour-btn").addEventListener("click", renderSheet);
    document.getElementById("print-colour-btn").addEventListener("click", () => window.print());
    renderSheet();

    // Activity 3: Make Your Own Story
    const state = { who: "milo", role: "doctor", place: "meadow" };
    const placeNames = {
      meadow: "the sunny flower meadow",
      clinic: "the cozy storybook clinic",
      town: "the cheerful neighbourhood town",
      space: "a twinkling starry sky",
      lab: "the bubbling rainbow lab"
    };

    function updateBuilder() {
      document.getElementById("custom-story-art").innerHTML = renderCustomStoryMarkup(state.who, state.role, state.place);
      const whoText = state.who === "both" ? "Milo and Maya" : state.who === "maya" ? "Maya" : "Milo";
      const prof = PROFESSIONS[state.role];
      const placeText = placeNames[state.place];

      const steps = [
        `${whoText} opened the wooden wardrobe and put on the ${prof.name} outfit.`,
        `Together, they packed their ${prof.accessories[0].name.toLowerCase()} and stepped into ${placeText}.`,
        `${prof.question} With a big smile, a brand-new WonderDrobe adventure began!`
      ];

      const list = document.getElementById("custom-story-steps");
      list.innerHTML = steps.map(s => `<li>${s}</li>`).join("");
      list.dataset.fullStory = steps.join(" ");
    }

    document.querySelectorAll("[data-build-who]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.who = btn.dataset.buildWho;
        document.querySelectorAll("[data-build-who]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        updateBuilder();
      });
    });

    document.querySelectorAll("[data-build-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.role = btn.dataset.buildRole;
        document.querySelectorAll("[data-build-role]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        updateBuilder();
      });
    });

    document.querySelectorAll("[data-build-place]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.place = btn.dataset.buildPlace;
        document.querySelectorAll("[data-build-place]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        updateBuilder();
      });
    });

    const readCustomBtn = document.getElementById("read-custom-story-btn");
    readCustomBtn.addEventListener("click", () => {
      const text = document.getElementById("custom-story-steps").dataset.fullStory;
      const gender = state.who === "milo" ? "male" : state.who === "maya" ? "female" : "soft";
      audioEngine.speak(text, readCustomBtn, { gender });
    });

    updateBuilder();

    // Activity 4: Little Discoveries
    let discIdx = 0;
    const emojiEl = document.getElementById("discover-emoji");
    const toolEl = document.getElementById("discover-tool-name");
    const clueEl = document.getElementById("discover-clue");
    const choicesEl = document.getElementById("discover-choices");
    const feedbackEl = document.getElementById("discover-feedback");
    const discoverSpeaker = document.getElementById("discover-speaker-btn");

    function renderDiscovery() {
      const item = DISCOVERY_ITEMS[discIdx];
      emojiEl.textContent = item.emoji;
      toolEl.textContent = item.tool;
      clueEl.textContent = item.clue;
      feedbackEl.textContent = "";
      choicesEl.innerHTML = "";

      Object.values(PROFESSIONS).forEach(p => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-paper";
        btn.style.fontSize = "var(--text-sm)";
        btn.textContent = p.name;
        btn.addEventListener("click", () => {
          if (p.id === item.answer) {
            audioEngine.playChime("success");
            feedbackEl.textContent = `🌟 ${item.reward}`;
            feedbackEl.style.color = "var(--leaf-deep)";
          } else {
            feedbackEl.textContent = `Good try! Think about who carries the ${item.tool.toLowerCase()}.`;
            feedbackEl.style.color = "var(--wood-dark)";
          }
        });
        choicesEl.appendChild(btn);
      });
    }

    discoverSpeaker.addEventListener("click", () => {
      const item = DISCOVERY_ITEMS[discIdx];
      audioEngine.speak(`${item.tool}. ${item.clue}`, discoverSpeaker, { gender: "soft" });
    });

    document.getElementById("discover-next-btn").addEventListener("click", () => {
      discIdx = (discIdx + 1) % DISCOVERY_ITEMS.length;
      audioEngine.playChime("page");
      renderDiscovery();
    });

    renderDiscovery();
  }

  /* ======================================================
     7. PRODUCT HOTSPOTS, PARENTS FAQ & QR DIALOG
     ====================================================== */
  function initProductAndParents() {
    const pins = Array.from(document.querySelectorAll(".hotspot-pin"));
    const badge = document.getElementById("hotspot-badge");
    const title = document.getElementById("hotspot-title");
    const summary = document.getElementById("hotspot-summary");

    pins.forEach(pin => {
      pin.addEventListener("click", () => {
        const id = Number(pin.dataset.hotspot);
        const item = PRODUCT_HOTSPOTS.find(h => h.id === id);
        if (!item) return;

        pins.forEach(p => p.setAttribute("aria-pressed", String(p === pin)));
        badge.textContent = `Component ${item.id} of ${PRODUCT_HOTSPOTS.length}`;
        title.textContent = item.title;
        summary.textContent = item.summary;
        audioEngine.playChime("sparkle");
      });
    });

    const faqContainer = document.getElementById("faq-accordion");
    PARENT_FAQS.forEach((faq, idx) => {
      const d = document.createElement("details");
      if (idx === 0) d.open = true;
      d.innerHTML = `
        <summary>${faq.q}</summary>
        <div class="faq-body"><p>${faq.a}</p></div>
      `;
      faqContainer.appendChild(d);
    });

    const form = document.getElementById("parent-contact-form");
    const status = document.getElementById("parent-form-status");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("parent-name").value.trim() || "Friend";
      status.textContent = `Thank you, ${name}! Your note has been recorded for our WonderDrobe team.`;
      form.reset();
      audioEngine.playChime("success");
    });

    const qrDialog = document.getElementById("qr-preview-dialog");
    document.getElementById("open-qr-preview-btn").addEventListener("click", () => {
      qrDialog.showModal();
    });

    qrDialog.querySelectorAll("[data-qr-jump]").forEach(link => {
      link.addEventListener("click", () => qrDialog.close());
    });

    if (new URLSearchParams(window.location.search).get("qr") === "1") {
      qrDialog.showModal();
    }

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      qrDialog.addEventListener("pointerdown", e => { pressedOutside = outside(e, qrDialog); });
      qrDialog.addEventListener("pointerup", e => { if (pressedOutside && outside(e, qrDialog)) qrDialog.close(); });
    }
  }

  /* ======================================================
     BOOT
     ====================================================== */
  initResponsiveNav();
  initHeroAndSound();
  initStoryboard();
  initExploreProfessions();
  initFriendsSection();
  initLearningCorner();
  initProductAndParents();
})();
