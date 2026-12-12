// WonderDrobe Packaging-Inspired Illustrations & Interactive Colouring Sheets
window.WonderDrobe = window.WonderDrobe || {};

(function () {
  const INK = "#5D4031";

  const SCENE_ALTS = {
    1: "Milo with curly brown hair and Maya with braided pigtails in floral everyday outfits beside the closed arched wooden wardrobe",
    2: "Milo and Maya clapping beside the glowing open arched wardrobe filled with dress-up outfits and woven baskets",
    3: "Milo and Maya looking up in wonder at five floating occupational outfits on wooden hangers",
    4: "Five bare-headed plush friends dressed as doctor, firefighter, police officer, scientist, and astronaut",
    5: "Milo as a scientist and Maya as an astronaut exploring a rainbow cut-paper landscape",
    6: "Milo and Maya waving warmly beside their open arched wooden wardrobe surrounded by golden stars"
  };

  const ADV_ALTS = {
    doctor: "Milo and Maya bare-headed in white doctor coats with stethoscopes and a clipboard",
    firefighter: "Milo and Maya bare-headed in coral-red firefighter jackets with yellow stripes",
    police: "Milo and Maya bare-headed in dusty-blue police uniforms with golden star badges",
    scientist: "Milo and Maya bare-headed in white scientist lab coats with a fizzing pink flask",
    astronaut: "Milo and Maya bare-headed in cream astronaut spacesuits holding a paper rocket"
  };

  function renderHeroDuoMarkup() {
    return `
      <div class="hero-duo-card">
        <picture>
          <source srcset="assets/images/hero-duo.webp?v=4" type="image/webp">
          <img
            src="assets/images/hero-duo.jpg?v=4"
            alt="Milo and Maya waving in their floral everyday outfits with curly and braided hair"
            width="604"
            height="561"
            fetchpriority="high"
          >
        </picture>
      </div>
    `;
  }

  function renderStorySceneMarkup(sceneId) {
    const alt = SCENE_ALTS[sceneId] || "WonderDrobe picture-book illustration";
    return `
      <picture>
        <source srcset="assets/images/scene-${sceneId}.webp?v=4" type="image/webp">
        <img
          src="assets/images/scene-${sceneId}.jpg?v=4"
          alt="${alt}"
          width="1040"
          height="780"
        >
      </picture>
    `;
  }

  function renderCharacterAdventureMarkup(friendId, professionId) {
    const alt = ADV_ALTS[professionId] || "Milo and Maya dressed up for play";
    const speakerName = friendId === "maya" ? "Maya" : "Milo";
    return `
      <picture>
        <source srcset="assets/images/adv-${professionId}.webp?v=4" type="image/webp">
        <img
          src="assets/images/adv-${professionId}.jpg?v=4"
          alt="${alt}"
          width="760"
          height="760"
        >
      </picture>
      <span class="custom-story-place-pill" style="margin-block-start: 0.45rem;">
        ${friendId === "maya" ? "🎀" : "🌻"} ${speakerName} is telling this adventure!
      </span>
    `;
  }

  function renderCustomStoryMarkup(friendId, professionId, settingId) {
    const settingMeta = {
      meadow: { bg: "#EEF6E8", label: "🌻 Sunny Meadow" },
      clinic: { bg: "#FBF0F3", label: "🏥 Cozy Clinic" },
      town: { bg: "#FAF0E2", label: "🏘️ Friendly Town" },
      space: { bg: "#E9E3F7", label: "🌙 Starry Space" },
      lab: { bg: "#EAF6EE", label: "🧪 Rainbow Lab" }
    };
    const s = settingMeta[settingId] || settingMeta.meadow;
    const alt = ADV_ALTS[professionId] || "Custom story illustration";
    const whoLabel = friendId === "both" ? "Milo & Maya" : friendId === "maya" ? "Maya" : "Milo";

    return `
      <div class="custom-story-frame" style="background: ${s.bg};">
        <picture>
          <source srcset="assets/images/adv-${professionId}.webp?v=4" type="image/webp">
          <img
            src="assets/images/adv-${professionId}.jpg?v=4"
            alt="${alt}"
            width="760"
            height="760"
          >
        </picture>
        <div style="display:flex; flex-wrap:wrap; gap:0.45rem; justify-content:center;">
          <span class="custom-story-place-pill">${s.label}</span>
          <span class="custom-story-place-pill">✨ Starring ${whoLabel}</span>
        </div>
      </div>
    `;
  }

  function renderColouringSheetSVG(templateId) {
    if (templateId === "wardrobe") {
      return `
        <svg viewBox="0 0 560 400" role="img" aria-label="Colouring sheet of the arched magical wardrobe">
          <rect data-region="sky" x="0" y="0" width="560" height="400" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="hill" d="M0 325 Q180 288 360 325 Q470 342 560 315 L560 400 L0 400 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <circle data-region="sun" cx="95" cy="75" r="32" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="cloud" d="M385 88 Q385 68 410 68 Q425 50 452 62 Q475 64 475 86 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="wardrobe-body" d="M168 104 Q280 54 392 104 L392 325 L168 325 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.6"/>
          <path data-region="door-left" d="M98 112 Q132 95 168 106 L168 320 L98 320 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="door-right" d="M392 106 Q428 95 462 112 L462 320 L392 320 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <rect data-region="outfit-1" x="195" y="136" width="44" height="60" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <rect data-region="outfit-2" x="258" y="136" width="44" height="60" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <rect data-region="outfit-3" x="321" y="136" width="44" height="60" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <rect data-region="drawer-1" x="184" y="255" width="90" height="52" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
          <rect data-region="drawer-2" x="286" y="255" width="90" height="52" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
        </svg>
      `;
    }
    if (templateId === "astronaut") {
      return `
        <svg viewBox="0 0 560 400" role="img" aria-label="Colouring sheet of bare-headed plush astronaut with curly hair and rocket">
          <rect data-region="space" x="0" y="0" width="560" height="400" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="moon" d="M0 325 Q280 275 560 325 L560 400 L0 400 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <circle data-region="planet" cx="115" cy="96" r="40" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <ellipse data-region="ring" cx="115" cy="96" rx="64" ry="13" fill="none" stroke="${INK}" stroke-width="2.5"/>
          <polygon data-region="star-1" points="455,54 461,68 477,70 465,80 468,95 455,87 442,95 445,80 433,70 449,68" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="rocket-body" d="M405 120 Q440 165 432 245 L378 245 Q370 165 405 120 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <circle data-region="rocket-window" cx="405" cy="182" r="16" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="rocket-fin-l" d="M378 215 L352 255 L380 245 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="rocket-fin-r" d="M432 215 L458 255 L430 245 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <path data-region="hair" d="M188 158 Q182 128 210 120 Q235 104 260 120 Q288 128 282 158 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <ellipse data-region="face" cx="235" cy="172" rx="40" ry="34" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <circle cx="220" cy="170" r="4" fill="${INK}"/>
          <circle cx="250" cy="170" r="4" fill="${INK}"/>
          <path d="M226 184 Q235 191 244 184" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
          <rect data-region="suit" x="195" y="212" width="80" height="74" rx="18" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <rect data-region="chest" x="215" y="232" width="40" height="24" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <ellipse data-region="boot-l" cx="212" cy="304" rx="18" ry="12" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
          <ellipse data-region="boot-r" cx="258" cy="304" rx="18" ry="12" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 560 400" role="img" aria-label="Colouring sheet of Milo and Maya showing their natural hair and floral outfits">
        <rect data-region="sky" x="0" y="0" width="560" height="400" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <path data-region="meadow" d="M0 302 Q280 265 560 302 L560 400 L0 400 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <circle data-region="sun" cx="475" cy="72" r="32" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <path data-region="cloud" d="M62 84 Q60 60 88 58 Q104 42 132 54 Q156 56 154 84 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <path data-region="milo-hair" d="M122 170 Q114 134 146 124 Q168 106 192 124 Q222 134 214 170 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <ellipse data-region="milo-face" cx="168" cy="176" rx="42" ry="36" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="152" cy="174" r="4" fill="${INK}"/><circle cx="184" cy="174" r="4" fill="${INK}"/>
        <path d="M159 190 Q168 198 177 190" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        <path data-region="milo-tunic" d="M128 214 Q168 208 208 214 L216 285 Q168 292 120 285 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <circle data-region="milo-flower" cx="182" cy="248" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
        <rect data-region="milo-pants" x="135" y="284" width="26" height="44" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <rect data-region="milo-pants-r" x="175" y="284" width="26" height="44" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <path data-region="maya-hair" d="M342 174 Q342 124 388 124 Q434 124 434 174 Q414 150 388 144 Q362 150 342 174 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <ellipse data-region="maya-face" cx="388" cy="176" rx="42" ry="36" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <circle cx="372" cy="174" r="4" fill="${INK}"/><circle cx="404" cy="174" r="4" fill="${INK}"/>
        <path d="M379 190 Q388 198 397 190" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse data-region="maya-braid-l" cx="342" cy="222" rx="11" ry="26" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <ellipse data-region="maya-braid-r" cx="434" cy="222" rx="11" ry="26" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <path data-region="maya-dress" d="M348 214 Q388 208 428 214 L438 286 Q388 294 338 286 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <circle data-region="maya-flower" cx="395" cy="252" r="14" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>
        <rect data-region="maya-legs" x="355" y="286" width="25" height="42" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
        <rect data-region="maya-legs-r" x="396" y="286" width="25" height="42" rx="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.5"/>
      </svg>
    `;
  }

  window.WonderDrobe.ILLUSTRATIONS = {
    renderHeroDuoMarkup,
    renderStorySceneMarkup,
    renderCharacterAdventureMarkup,
    renderCustomStoryMarkup,
    renderColouringSheetSVG
  };
})();
