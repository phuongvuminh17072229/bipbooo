// =========================================================================
    // 1. ASSETS & SEQUENTIAL 12-UNIT MAP (UNIT 1 -> UNIT 12)
    // =========================================================================
    const ROBOT_IMG = {
      glitch: "./assets/bipbo-glitch.jpg",
      happy: "./assets/bipbo-happy.jpg"
    };

    const MAP_STATIONS = [
      { id: 1,  x: 19, y: 63, titleEn: "Unit 1: My New School", active: false, theme: "locked" },
      { id: 2,  x: 36, y: 36, titleEn: "Unit 2: My House", active: true,  theme: "active" },
      { id: 3,  x: 45, y: 41, titleEn: "Unit 3: My Friends", active: false, theme: "locked" },
      { id: 4,  x: 49, y: 24, titleEn: "Unit 4: My Neighbourhood", active: false, theme: "locked" },
      { id: 5,  x: 57, y: 38, titleEn: "Unit 5: Natural Wonders", active: false, theme: "locked" },
      { id: 6,  x: 69, y: 30, titleEn: "Unit 6: Our Tet Holiday", active: false, theme: "locked" },
      { id: 7,  x: 79, y: 40, titleEn: "Unit 7: Television", active: false, theme: "locked" },
      { id: 8,  x: 82, y: 55, titleEn: "Unit 8: Sports and Games", active: false, theme: "locked" },
      { id: 9,  x: 76, y: 68, titleEn: "Unit 9: Cities of the World", active: false, theme: "locked-pink" },
      { id: 10, x: 66, y: 76, titleEn: "Unit 10: Houses in the Future", active: false, theme: "locked-pink" },
      { id: 11, x: 56, y: 88, titleEn: "Unit 11: Our Greener World", active: false, theme: "locked-pink" },
      { id: 12, x: 29, y: 74, titleEn: "Unit 12: Robots", active: false, theme: "locked-pink" }
    ];

    // =========================================================================
    // 2. VISUAL RENDERER (SUPPORTS REAL GOOGLE IMAGE / UPLOADED imageUrl + SVG FALLBACK)
    // =========================================================================
    function hasVisualAsset(item) {
      return Boolean(item && (item.imageUrl || item.img));
    }

    function renderVisualAsset(item) {
      if (item && item.imageUrl) {
        const fallback = item.img ? `<div style="display:none" class="w-full h-full">${getIllustrationSVG(item.img)}</div>` : "";
        const onErr = item.img
          ? "this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';"
          : "this.parentElement.style.display='none';";
        return `<img src="${escapeHTML(item.imageUrl)}" referrerpolicy="no-referrer" loading="lazy" alt="${escapeHTML(item.word || 'Illustration')}" class="w-full h-full object-contain bg-white" onerror="${onErr}" />${fallback}`;
      }
      if (item && item.img) {
        return getIllustrationSVG(item.img);
      }
      return "";
    }

    function getIllustrationSVG(key) {
      const svgs = {
        air_conditioner: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#e0f2fe"/><rect x="34" y="28" width="152" height="52" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><line x1="48" y1="64" x2="172" y2="64" stroke="#1e293b" stroke-width="3.5"/><circle cx="164" cy="44" r="5" fill="#22c55e" stroke="#1e293b" stroke-width="2"/><path d="M68 88 Q62 104 72 118 M110 88 Q104 104 114 118 M152 88 Q146 104 156 118" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/><text x="172" y="120" font-size="22">❄️</text></svg>`,
        apartment: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#dbeafe"/><rect x="64" y="18" width="92" height="114" rx="8" fill="#60a5fa" stroke="#1e293b" stroke-width="4"/><g fill="#fef08a" stroke="#1e293b" stroke-width="2.5"><rect x="76" y="30" width="18" height="18" rx="3"/><rect x="102" y="30" width="18" height="18" rx="3"/><rect x="128" y="30" width="18" height="18" rx="3"/><rect x="76" y="58" width="18" height="18" rx="3"/><rect x="102" y="58" width="18" height="18" rx="3"/><rect x="128" y="58" width="18" height="18" rx="3"/><rect x="76" y="86" width="18" height="18" rx="3"/><rect x="128" y="86" width="18" height="18" rx="3"/></g><rect x="98" y="96" width="24" height="36" rx="4" fill="#fb923c" stroke="#1e293b" stroke-width="3"/></svg>`,
        bathroom: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#cffafe"/><path d="M46 82 L174 82 L166 118 Q164 128 150 128 L70 128 Q56 128 54 118 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><path d="M160 82 L160 44 Q160 32 146 32 L138 32" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><path d="M134 40 L128 54 M140 42 L138 56 M146 40 L148 54" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="70" r="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/><circle cx="96" cy="64" r="12" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/></svg>`,
        chest_of_drawers: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef3c7"/><rect x="58" y="22" width="104" height="104" rx="10" fill="#b45309" stroke="#1e293b" stroke-width="4"/><g fill="#f59e0b" stroke="#1e293b" stroke-width="3"><rect x="68" y="32" width="84" height="24" rx="5"/><rect x="68" y="62" width="84" height="24" rx="5"/><rect x="68" y="92" width="84" height="24" rx="5"/></g><circle cx="110" cy="44" r="4" fill="#fef08a"/><circle cx="110" cy="74" r="4" fill="#fef08a"/><circle cx="110" cy="104" r="4" fill="#fef08a"/></svg>`,
        cupboard: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#ffedd5"/><rect x="62" y="18" width="96" height="114" rx="10" fill="#fb923c" stroke="#1e293b" stroke-width="4"/><rect x="72" y="28" width="76" height="44" rx="6" fill="#fff7ed" stroke="#1e293b" stroke-width="3"/><text x="80" y="58" font-size="24">☕</text><text x="114" y="58" font-size="24">🍽️</text><line x1="110" y1="78" x2="110" y2="128" stroke="#1e293b" stroke-width="3"/></svg>`,
        department_store: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fce7f3"/><rect x="38" y="32" width="144" height="96" rx="10" fill="#f472b6" stroke="#1e293b" stroke-width="4"/><rect x="52" y="20" width="116" height="24" rx="8" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/><text x="110" y="37" text-anchor="middle" font-size="13" font-weight="900" fill="#1e293b">SHOPPING</text><rect x="52" y="58" width="38" height="36" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="3"/><rect x="130" y="58" width="38" height="36" rx="6" fill="#bae6fd" stroke="#1e293b" stroke-width="3"/><rect x="96" y="76" width="28" height="52" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="3"/></svg>`,
        dishwasher: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#cffafe"/><rect x="60" y="22" width="100" height="106" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><rect x="60" y="22" width="100" height="24" rx="10" fill="#38bdf8" stroke="#1e293b" stroke-width="4"/><circle cx="110" cy="86" r="24" fill="#e0f2fe" stroke="#1e293b" stroke-width="3"/><text x="96" y="94" font-size="22">🍽️</text></svg>`,
        fridge: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#ccfbf1"/><rect x="72" y="16" width="76" height="118" rx="14" fill="#e0f2fe" stroke="#1e293b" stroke-width="4"/><line x1="72" y1="62" x2="148" y2="62" stroke="#1e293b" stroke-width="4"/><text x="90" y="46" font-size="18">❄️</text><text x="90" y="98" font-size="18">🥛</text></svg>`,
        furniture: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef3c7"/><rect x="30" y="68" width="90" height="44" rx="10" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/><rect x="134" y="42" width="54" height="70" rx="8" fill="#d97706" stroke="#1e293b" stroke-width="3.5"/><circle cx="52" cy="40" r="14" fill="#fde047" stroke="#1e293b" stroke-width="3"/></svg>`,
        hall: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#ede9fe"/><polygon points="20,18 76,46 76,104 20,132" fill="#c4b5fd" stroke="#1e293b" stroke-width="3.5"/><polygon points="200,18 144,46 144,104 200,132" fill="#c4b5fd" stroke="#1e293b" stroke-width="3.5"/><rect x="76" y="46" width="68" height="58" fill="#fef3c7" stroke="#1e293b" stroke-width="3.5"/><rect x="96" y="62" width="28" height="42" rx="4" fill="#fb923c" stroke="#1e293b" stroke-width="3"/></svg>`,
        kitchen: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#ffedd5"/><rect x="28" y="76" width="164" height="52" rx="8" fill="#fb923c" stroke="#1e293b" stroke-width="4"/><rect x="44" y="88" width="44" height="28" rx="5" fill="#1e293b"/><text x="130" y="62" font-size="26">🍳</text></svg>`,
        living_room: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#dcfce7"/><rect x="42" y="72" width="114" height="42" rx="12" fill="#38bdf8" stroke="#1e293b" stroke-width="4"/><rect x="74" y="22" width="54" height="34" rx="6" fill="#fef08a" stroke="#1e293b" stroke-width="3.5"/><text x="172" y="64" font-size="24">🪴</text></svg>`,
        messy: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fee2e2"/><rect x="36" y="74" width="148" height="46" rx="10" fill="#93c5fd" stroke="#1e293b" stroke-width="4"/><text x="48" y="68" font-size="26">👕</text><text x="110" y="72" font-size="24">🧦</text><text x="146" y="114" font-size="24">📚</text><text x="78" y="120" font-size="22">👟</text></svg>`,
        microwave: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#e0e7ff"/><rect x="38" y="34" width="144" height="84" rx="12" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><rect x="50" y="46" width="90" height="60" rx="8" fill="#334155" stroke="#1e293b" stroke-width="3"/><text x="80" y="86" font-size="26">🍲</text></svg>`,
        sofa: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef9c3"/><rect x="44" y="54" width="132" height="56" rx="14" fill="#f43f5e" stroke="#1e293b" stroke-width="4"/><rect x="64" y="72" width="38" height="24" rx="6" fill="#fde047" stroke="#1e293b" stroke-width="3"/><rect x="118" y="72" width="38" height="24" rx="6" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/></svg>`,
        stilt_house: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#dcfce7"/><line x1="68" y1="88" x2="68" y2="134" stroke="#78350f" stroke-width="7"/><line x1="110" y1="88" x2="110" y2="134" stroke="#78350f" stroke-width="7"/><line x1="152" y1="88" x2="152" y2="134" stroke="#78350f" stroke-width="7"/><rect x="58" y="56" width="104" height="36" rx="4" fill="#d97706" stroke="#1e293b" stroke-width="3.5"/><polygon points="44,58 110,18 176,58" fill="#92400e" stroke="#1e293b" stroke-width="4"/></svg>`,
        wardrobe: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef9c3"/><rect x="64" y="18" width="92" height="114" rx="10" fill="#d97706" stroke="#1e293b" stroke-width="4"/><line x1="110" y1="18" x2="110" y2="108" stroke="#1e293b" stroke-width="3.5"/><line x1="64" y1="108" x2="156" y2="108" stroke="#1e293b" stroke-width="3.5"/></svg>`,
        attic: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#ede9fe"/><polygon points="35,96 110,24 185,96" fill="#fb923c" stroke="#1e293b" stroke-width="4"/><rect x="52" y="96" width="116" height="38" fill="#fef3c7" stroke="#1e293b" stroke-width="4"/><circle cx="110" cy="68" r="18" fill="#bae6fd" stroke="#1e293b" stroke-width="3.5"/></svg>`,
        dining_room: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef3c7"/><rect x="64" y="72" width="92" height="14" rx="5" fill="#b45309" stroke="#1e293b" stroke-width="3.5"/><line x1="76" y1="86" x2="76" y2="126" stroke="#1e293b" stroke-width="5"/><line x1="144" y1="86" x2="144" y2="126" stroke="#1e293b" stroke-width="5"/><text x="92" y="64" font-size="28">🍲</text></svg>`,
        sink: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#e0f2fe"/><path d="M56 76 L164 76 L154 106 Q150 114 138 114 L82 114 Q70 114 66 106 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><path d="M110 76 L110 46 Q110 34 124 34 Q134 34 134 46" fill="none" stroke="#64748b" stroke-width="6"/></svg>`,
        armchair: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fae8ff"/><rect x="66" y="42" width="88" height="68" rx="18" fill="#a855f7" stroke="#1e293b" stroke-width="4"/><rect x="52" y="72" width="24" height="42" rx="10" fill="#9333ea" stroke="#1e293b" stroke-width="3.5"/><rect x="144" y="72" width="24" height="42" rx="10" fill="#9333ea" stroke="#1e293b" stroke-width="3.5"/></svg>`,
        cooker: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fee2e2"/><rect x="60" y="30" width="100" height="98" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><rect x="74" y="64" width="72" height="48" rx="8" fill="#334155" stroke="#1e293b" stroke-width="3"/><text x="96" y="98" font-size="24">🔥</text></svg>`,
        bedroom: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fce7f3"/><rect x="44" y="74" width="132" height="44" rx="10" fill="#60a5fa" stroke="#1e293b" stroke-width="4"/><rect x="44" y="52" width="18" height="76" rx="6" fill="#92400e" stroke="#1e293b" stroke-width="3.5"/><rect x="102" y="74" width="74" height="30" rx="6" fill="#f472b6" stroke="#1e293b" stroke-width="3"/></svg>`,
        scene_hat_under_bed: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef3c7"/><rect x="38" y="60" width="144" height="28" rx="8" fill="#60a5fa" stroke="#1e293b" stroke-width="4"/><rect x="38" y="38" width="14" height="82" rx="4" fill="#92400e" stroke="#1e293b" stroke-width="3.5"/><rect x="168" y="52" width="14" height="68" rx="4" fill="#92400e" stroke="#1e293b" stroke-width="3.5"/><text x="116" y="120" font-size="28">👒</text></svg>`,
        scene_cat_next_sink: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#e0f2fe"/><rect x="36" y="68" width="102" height="58" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><path d="M84 68 L84 44 Q84 36 96 36" fill="none" stroke="#64748b" stroke-width="5"/><text x="148" y="114" font-size="38">🐱</text></svg>`,
        scene_pool_front_house: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#bae6fd"/><path d="M0 78 L220 78 L220 150 L0 150 Z" fill="#86efac"/><polygon points="68,46 110,14 152,46" fill="#ef4444" stroke="#1e293b" stroke-width="3.5"/><rect x="76" y="46" width="68" height="36" fill="#fef3c7" stroke="#1e293b" stroke-width="3.5"/><rect x="101" y="58" width="18" height="24" rx="2" fill="#92400e"/><polygon points="56,96 164,96 184,136 36,136" fill="#38bdf8" stroke="#1e293b" stroke-width="4"/><text x="20" y="76" font-size="22">🌳</text><text x="176" y="76" font-size="22">🌳</text></svg>`,
        scene_living_two_fans: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#dcfce7"/><rect x="52" y="92" width="116" height="36" rx="10" fill="#38bdf8" stroke="#1e293b" stroke-width="3.5"/><g stroke="#1e293b" stroke-width="3"><circle cx="62" cy="46" r="22" fill="#ffffff"/><path d="M62 28 L62 64 M44 46 L80 46" stroke="#0284c7" stroke-width="4"/><line x1="62" y1="68" x2="62" y2="88" stroke-width="4"/><circle cx="158" cy="46" r="22" fill="#ffffff"/><path d="M158 28 L158 64 M140 46 L176 46" stroke="#0284c7" stroke-width="4"/><line x1="158" y1="68" x2="158" y2="88" stroke-width="4"/></g><rect x="96" y="14" width="28" height="22" rx="8" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/><text x="110" y="30" text-anchor="middle" font-size="14" font-weight="900">2x</text></svg>`,
        scene_vase_on_table: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef9c3"/><rect x="44" y="88" width="132" height="14" rx="5" fill="#b45309" stroke="#1e293b" stroke-width="3.5"/><line x1="60" y1="102" x2="60" y2="134" stroke="#1e293b" stroke-width="6"/><line x1="160" y1="102" x2="160" y2="134" stroke="#1e293b" stroke-width="6"/><path d="M98 56 L122 56 L128 88 L92 88 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3.5"/><circle cx="110" cy="28" r="10" fill="#f43f5e" stroke="#1e293b" stroke-width="2.5"/><circle cx="94" cy="36" r="8" fill="#fb923c" stroke="#1e293b" stroke-width="2.5"/><circle cx="126" cy="36" r="8" fill="#a855f7" stroke="#1e293b" stroke-width="2.5"/></svg>`,
        scene_two_bathrooms: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#cffafe"/><rect x="18" y="28" width="84" height="96" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/><rect x="118" y="28" width="84" height="96" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/><text x="60" y="92" text-anchor="middle" font-size="38">🛁</text><text x="160" y="92" text-anchor="middle" font-size="38">🛁</text><rect x="94" y="10" width="32" height="22" rx="8" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/><text x="110" y="26" text-anchor="middle" font-size="13" font-weight="900">2x</text></svg>`,
        scene_bed_next_living: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#f1f5f9"/><rect x="14" y="24" width="92" height="102" rx="14" fill="#fce7f3" stroke="#1e293b" stroke-width="3.5"/><rect x="114" y="24" width="92" height="102" rx="14" fill="#dcfce7" stroke="#1e293b" stroke-width="3.5"/><text x="60" y="84" text-anchor="middle" font-size="38">🛏️</text><text x="160" y="84" text-anchor="middle" font-size="38">🛋️</text></svg>`,
        scene_house_plan_2bed: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef3c7"/><g stroke="#1e293b" stroke-width="3"><rect x="16" y="18" width="90" height="54" rx="10" fill="#fce7f3"/><rect x="114" y="18" width="90" height="54" rx="10" fill="#fce7f3"/><rect x="16" y="78" width="90" height="54" rx="10" fill="#dcfce7"/><rect x="114" y="78" width="90" height="54" rx="10" fill="#ffedd5"/></g><text x="61" y="54" text-anchor="middle" font-size="26">🛏️</text><text x="159" y="54" text-anchor="middle" font-size="26">🛏️</text><text x="61" y="114" text-anchor="middle" font-size="26">🛋️</text><text x="159" y="114" text-anchor="middle" font-size="26">🍳</text></svg>`,
        scene_no_aircon: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fee2e2"/><rect x="38" y="34" width="144" height="50" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="7 5"/><circle cx="110" cy="60" r="36" fill="none" stroke="#ef4444" stroke-width="6"/><line x1="84" y1="34" x2="136" y2="86" stroke="#ef4444" stroke-width="6"/><text x="110" y="126" text-anchor="middle" font-size="14" font-weight="900" fill="#b91c1c">NO AIR-CONDITIONER (0)</text></svg>`,
        scene_table_between_chairs: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fae8ff"/><text x="26" y="106" font-size="40">🪑</text><rect x="80" y="76" width="60" height="12" rx="4" fill="#b45309" stroke="#1e293b" stroke-width="3.5"/><line x1="110" y1="88" x2="110" y2="118" stroke="#1e293b" stroke-width="6"/><text x="152" y="106" font-size="40">🪑</text></svg>`,
        scene_bag_under_bed: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#dbeafe"/><rect x="34" y="54" width="152" height="30" rx="8" fill="#fb923c" stroke="#1e293b" stroke-width="4"/><text x="78" y="118" font-size="28">🎒</text><text x="118" y="118" font-size="26">⚽</text></svg>`,
        scene_dog_behind_shelf: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#fef9c3"/><text x="128" y="64" font-size="34">🐶</text><rect x="64" y="42" width="76" height="86" rx="8" fill="#d97706" stroke="#1e293b" stroke-width="4"/><text x="76" y="66" font-size="20">📚</text></svg>`,
        scene_model_room: `<svg viewBox="0 0 220 150" class="w-full h-full"><rect width="220" height="150" rx="20" fill="#e0f2fe"/><rect x="14" y="88" width="90" height="40" rx="8" fill="#60a5fa" stroke="#1e293b" stroke-width="3"/><text x="58" y="115" text-anchor="middle" font-size="22">🛏️</text><rect x="122" y="74" width="82" height="54" rx="8" fill="#fb923c" stroke="#1e293b" stroke-width="3"/><text x="163" y="108" text-anchor="middle" font-size="22">📚</text><rect x="128" y="20" width="64" height="32" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><text x="160" y="42" text-anchor="middle" font-size="14">❄️</text><text x="52" y="44" font-size="24">🪟</text><text x="26" y="142" font-size="18">🎒</text></svg>`
      };
      return svgs[key] || svgs.living_room;
    }

    // =========================================================================
    // 3. UNIT 2 QUESTION BANKS (WITH DIVERSE FORMATS, POS, 3 GRADED EXAMPLES & NOTES)
    // =========================================================================
    const QUESTIONS_PER_STAGE = 10;

    let UNIT2_POOL = {
      stage1: [

        {
                "id": "lgh_1",
                "format": "cloze",
                "word": "room",
                "ipa": "/ruːm/",
                "pos": "noun",
                "vi": "phòng",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/1room.jpg",
                "img": "",
                "desc": "My house is small, so I share a ______ with my younger sister.",
                "promptB1": "After tidying up all morning, his ______ looks much bigger and brighter.",
                "hintNuance": "A separate space inside a house with walls and a door.",
                "examples": [
                        "His room looks so big.",
                        "This room has two large windows.",
                        "My sister and I share a cozy room on the second floor."
                ],
                "note": "Từ gốc ghép tạo thành 'bedroom', 'living room', 'bathroom'."
        },
        {
                "id": "lgh_2",
                "format": "cloze",
                "word": "sister",
                "ipa": "/ˈsɪstə(r)/",
                "pos": "noun",
                "vi": "em gái, chị gái",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0816/sister.png",
                "img": "",
                "desc": "Lan is my younger ______. She is in Grade 4.",
                "promptB1": "My older ______ helps me decorate my bedroom every weekend.",
                "hintNuance": "A girl or woman who has the same parents as you.",
                "examples": [
                        "She is my sister.",
                        "My younger sister loves drawing strange houses.",
                        "I often share my bedroom and comic books with my older sister."
                ],
                "note": "Phân biệt: 'older sister' (chị gái), 'younger sister' (em gái)."
        },
        {
                "id": "lgh_3",
                "format": "cloze",
                "word": "behind",
                "ipa": "/bɪˈhaɪnd/",
                "pos": "preposition",
                "vi": "phía sau",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/3behind.jpeg",
                "img": "",
                "desc": "The mouse is standing ______ the box.",
                "promptB1": "The mouse is standing ______ the box.",
                "hintNuance": "At the back of someone or something (opposite of 'in front of').",
                "examples": [
                        "Is there a TV behind you?",
                        "The dog is hiding behind the bookshelf.",
                        "There is a tall green tree behind my grandparents' house."
                ],
                "note": "Trái nghĩa với 'in front of' (phía trước).",
                "lockedPrompt": true,
                "imageCaption": "A grey cartoon mouse standing behind an orange box."
        },
        {
                "id": "lgh_4",
                "format": "cloze",
                "word": "where",
                "ipa": "/weə(r)/",
                "pos": "adverb",
                "vi": "ở đâu",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/4where.jpg",
                "img": "",
                "desc": "______ do you live, Mi? — I live in a town house.",
                "promptB1": "Excuse me, ______ did you buy those colorful lamps?",
                "hintNuance": "Question word used to ask about a place or location.",
                "examples": [
                        "Where do you live, Mi?",
                        "Where is the bathroom in this house?",
                        "Do you know where my school bag and pillow are?"
                ],
                "note": "Không nhầm chính tả với 'were' (quá khứ của 'are')."
        },
        {
                "id": "lgh_5",
                "format": "cloze",
                "word": "live",
                "ipa": "/lɪv/",
                "pos": "verb",
                "vi": "sống",
                "imageUrl": "",
                "img": "",
                "desc": "I ______ with my parents and younger brother in Ha Noi.",
                "promptB1": "My grandparents ______ in a peaceful country house near a river.",
                "hintNuance": "To have your home in a particular place.",
                "examples": [
                        "I live near here.",
                        "We live in a small apartment in the city.",
                        "My cousin and her parents live in a modern townhouse."
                ],
                "note": "Không nhầm 'live' (sống) với 'leave' (rời đi)."
        },
        {
                "id": "lgh_6",
                "format": "cloze",
                "word": "townhouse",
                "ipa": "/ˈtaʊn.haʊs/",
                "pos": "noun",
                "vi": "căn nhà phố",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/6townhouse.jpg",
                "img": "",
                "desc": "My family lives in a tall ______ on a busy street in the city.",
                "promptB1": "Unlike a country cottage, a ______ is built in a row inside a town or city.",
                "hintNuance": "A multi-floor house in a town or city, often joined to neighboring houses.",
                "examples": [
                        "I live in a townhouse.",
                        "Her townhouse has three floors and a small balcony.",
                        "There is a department store just five minutes from our townhouse."
                ],
                "note": "Có thể viết liền 'townhouse' hoặc tách 'town house'."
        },
        {
                "id": "lgh_7",
                "format": "cloze",
                "word": "parents",
                "ipa": "/ˈpeərənts/",
                "pos": "noun",
                "vi": "bố mẹ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/7parents_1.jpg",
                "img": "",
                "desc": "I live with my ______ and my younger brother.",
                "promptB1": "My ______ are buying new furniture for our living room this weekend.",
                "hintNuance": "Your mother and father together (plural noun).",
                "examples": [
                        "I live with my parents and younger brother.",
                        "My parents love cooking together in the kitchen.",
                        "Both of my parents work near the city center."
                ],
                "note": "Luôn thêm 's' khi nói chung cả bố và mẹ ('parents')."
        },
        {
                "id": "lgh_8",
                "format": "cloze",
                "word": "flat",
                "ipa": "/flæt/",
                "pos": "noun",
                "vi": "căn hộ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/8flat_1.jpg",
                "img": "apartment",
                "desc": "We are moving to a new ______ on the 8th floor next month!",
                "promptB1": "In British English, an apartment inside a tall building is called a ______.",
                "hintNuance": "British English synonym for 'apartment' (4 letters).",
                "examples": [
                        "We are moving to a flat next month!",
                        "Their flat has two bedrooms and a sunny balcony.",
                        "Living in a city flat is very convenient because shops are nearby."
                ],
                "note": "Đồng nghĩa với 'apartment' (căn hộ)."
        },
        {
                "id": "lgh_9",
                "format": "cloze",
                "word": "aunt",
                "ipa": "/ɑːnt/",
                "pos": "noun",
                "vi": "dì/ cô/ bác gái",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/9aunt.jpg",
                "img": "",
                "desc": "My mother's sister is my ______. She lives near our house.",
                "promptB1": "My ______ has a daughter named Vy, who is my favorite cousin.",
                "hintNuance": "The sister of your father or mother, or the wife of your uncle.",
                "examples": [
                        "My aunt lives near there.",
                        "My aunt has a daughter named Vy.",
                        "Every Sunday, we visit my aunt's house for lunch."
                ],
                "note": "Phân biệt chính tả: 'aunt' (cô/dì) khác với 'ant' (con kiến)."
        },
        {
                "id": "lgh_10",
                "format": "cloze",
                "word": "cousin",
                "ipa": "/ˈkʌzn/",
                "pos": "noun",
                "vi": "anh/ chị/ em họ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/10cousin.jpg",
                "img": "",
                "desc": "My aunt's son is my ______. I love playing chess with him.",
                "promptB1": "My ______'s dad is my uncle, and we go to the same secondary school.",
                "hintNuance": "The child of your aunt or uncle.",
                "examples": [
                        "I can play with my cousin.",
                        "My cousin lives in a big flat in Da Nang.",
                        "Every summer holiday, my cousin stays in our spare bedroom."
                ],
                "note": "Dùng chung cho cả anh, chị và em họ."
        },
        {
                "id": "lgh_11",
                "format": "cloze",
                "word": "living room",
                "ipa": "/ˈlɪvɪŋ ruːm/",
                "pos": "noun",
                "vi": "phòng khách",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/11living-room.jpg",
                "img": "living_room",
                "desc": "There is a big sofa and a television in our ______.",
                "promptB1": "Every evening after dinner, my whole family chats and watches TV in the ______.",
                "hintNuance": "The main room where a family relaxes and welcomes guests (2 words).",
                "examples": [
                        "There is a living room.",
                        "There are two family photos on the living room wall.",
                        "Our living room is bright because it has a huge window."
                ],
                "note": "Viết tách 2 từ ('living room')."
        },
        {
                "id": "lgh_12",
                "format": "cloze",
                "word": "bedroom",
                "ipa": "/ˈbedruːm/",
                "pos": "noun",
                "vi": "phòng ngủ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/12bedroom.jpg",
                "img": "bedroom",
                "desc": "There is a soft bed, a desk, and a wardrobe in my ______.",
                "promptB1": "Don't forget we need two new lamps for my ______ before winter.",
                "hintNuance": "The room where you sleep at night.",
                "examples": [
                        "There's a bedroom.",
                        "My bedroom is next to the bathroom.",
                        "I love reading comic books in my quiet bedroom every evening."
                ],
                "note": "Viết liền 1 từ ('bedroom')."
        },
        {
                "id": "lgh_13",
                "format": "cloze",
                "word": "kitchen",
                "ipa": "/ˈkɪtʃɪn/",
                "pos": "noun",
                "vi": "phòng bếp",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/13kitchen.jpg",
                "img": "kitchen",
                "desc": "Mum is cooking dinner in the ______.",
                "promptB1": "There is a modern fridge, a sink, and a dishwasher in our ______.",
                "hintNuance": "The room where your family prepares and cooks meals.",
                "examples": [
                        "There's a kitchen in my house.",
                        "Mum is cooking dinner in the kitchen.",
                        "My grandfather likes the kitchen the best because it always smells delicious."
                ],
                "note": "Đừng nhầm chính tả với 'chicken' (con gà)."
        },
        {
                "id": "lgh_14",
                "format": "cloze",
                "word": "bathroom",
                "ipa": "/ˈbæθ.rʊm/",
                "pos": "noun",
                "vi": "phòng tắm",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/14bathrooms.jpg",
                "img": "bathroom",
                "desc": "Every morning, I brush my teeth and wash my face in the ______.",
                "promptB1": "Our house has a clean ______ with a shower, a sink, and a mirror.",
                "hintNuance": "The room with a shower, bath, sink, and toilet.",
                "examples": [
                        "There are two bathrooms.",
                        "I have one toilet in my bathroom.",
                        "Please hang your wet towel neatly in the bathroom after your shower."
                ],
                "note": "Khác với 'bath' (chỉ cái bồn tắm)."
        },
        {
                "id": "lgh_15",
                "format": "cloze",
                "word": "buy",
                "ipa": "/baɪ/",
                "pos": "verb",
                "vi": "mua",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/15buy.jpg",
                "img": "",
                "desc": "Let's go to the department store to ______ a new lamp.",
                "promptB1": "Where did your parents ______ that wooden chest of drawers?",
                "hintNuance": "To pay money to get something from a shop (3 letters).",
                "examples": [
                        "Where did you buy them?",
                        "Let's go to the department store to buy one.",
                        "My parents want to buy some new pillows for the sofa."
                ],
                "note": "Đồng âm với 'by' (bởi) và 'bye' (tạm biệt) — chú ý chính tả!"
        },
        {
                "id": "lgh_16",
                "format": "cloze",
                "word": "house",
                "ipa": "/haʊs/",
                "pos": "noun",
                "vi": "nhà",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/16house.jpg",
                "img": "",
                "desc": "There is a small garden in front of my grandmother's ______.",
                "promptB1": "Nam's ______ is small, but every room inside is neat and comfortable.",
                "hintNuance": "A building where a family lives.",
                "examples": [
                        "In the department store near our house.",
                        "My grandmother's house is in Hanoi.",
                        "We want to draw our own strange house for the English project."
                ],
                "note": "Số nhiều 'houses' phát âm là /ˈhaʊzɪz/."
        },
        {
                "id": "lgh_17",
                "format": "cloze",
                "word": "lamp",
                "ipa": "/læmp/",
                "pos": "noun",
                "vi": "đèn",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/17lamps.jpg",
                "img": "",
                "desc": "Please turn on the ______ on my study desk so I can read clearly.",
                "promptB1": "The sleepy cat is sitting right under the ______ next to the chair.",
                "hintNuance": "A device that gives light on a desk or beside a bed.",
                "examples": [
                        "Don't forget we need two lamps for my bedroom.",
                        "The cat is under the lamp.",
                        "There is a warm yellow lamp on the small table next to my bed."
                ],
                "note": "Không nhầm 'lamp' (cái đèn) với 'lamb' (con cừu non)."
        },
        {
                "id": "lgh_18",
                "format": "cloze",
                "word": "sink",
                "ipa": "/sɪŋk/",
                "pos": "noun",
                "vi": "bồn rửa",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/18sinks.jpg",
                "img": "sink",
                "desc": "Wash your hands with soap in the ______ before dinner.",
                "promptB1": "Don't leave dirty bowls piled up in the kitchen ______ after lunch.",
                "hintNuance": "A basin with a water tap in the kitchen or bathroom.",
                "examples": [
                        "My room has two sinks.",
                        "The cat is sitting next to the sink.",
                        "There are some clean bowls drying next to the kitchen sink."
                ],
                "note": "Phát âm /sɪŋk/, khác với 'think'."
        },
        {
                "id": "lgh_19",
                "format": "cloze",
                "word": "dishwasher",
                "ipa": "/ˈdɪʃwɒʃə(r)/",
                "pos": "noun",
                "vi": "máy rửa bát",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/295183457-350343233962738-5416501563078578716-n.jpg",
                "img": "dishwasher",
                "desc": "We wash dirty dishes and plates in the ______.",
                "promptB1": "After a big family meal, we put all the dirty bowls and plates into the ______.",
                "hintNuance": "An electric kitchen machine that washes plates and bowls.",
                "examples": [
                        "I have a dishwasher in my kitchen.",
                        "We wash dirty dishes and plates in the dishwasher.",
                        "Our new dishwasher saves my parents a lot of time after dinner."
                ],
                "note": "Dễ nhầm với 'washing machine' (máy giặt quần áo)."
        },
        {
                "id": "lgh_20",
                "format": "cloze",
                "word": "chest of drawers",
                "ipa": "/ˌtʃest əv ˈdrɔːrz/",
                "pos": "noun",
                "vi": "tủ có ngăn kéo",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294796365-280020671005243-1410679913039728799-n.jpg",
                "img": "chest_of_drawers",
                "desc": "I keep my folded socks and T-shirts inside the wooden ______ in my bedroom.",
                "promptB1": "You hang coats in a wardrobe, but you store folded clothes in a ______ (3 words).",
                "hintNuance": "A 3-word piece of furniture with sliding boxes for clothes.",
                "examples": [
                        "I have one chest of drawers in my room.",
                        "There is a brown chest of drawers next to my bed.",
                        "Your warm winter socks are inside the top box of the chest of drawers."
                ],
                "note": "Luôn có 's' ở cuối từ 'drawers'."
        },
        {
                "id": "lgh_21",
                "format": "cloze",
                "word": "fridge",
                "ipa": "/frɪdʒ/",
                "pos": "noun",
                "vi": "tủ lạnh",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294974667-763570334770764-7573457640968067345-n.jpg",
                "img": "fridge",
                "desc": "The milk and fruit are cold because they are inside the ______.",
                "promptB1": "Put the fresh vegetables and cold drinks back into the ______ right away.",
                "hintNuance": "A tall cold kitchen machine that keeps food fresh.",
                "examples": [
                        "I have a fridge in my living room.",
                        "The milk and fruit are cold because they are inside the fridge.",
                        "There isn't much milk left in the kitchen fridge today."
                ],
                "note": "Chú ý chữ 'd' trước 'ge' ('fridge')."
        },
        {
                "id": "lgh_22",
                "format": "cloze",
                "word": "picture",
                "ipa": "/ˈpɪktʃə(r)/",
                "pos": "noun",
                "vi": "bức tranh",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/22picture.jpg",
                "img": "",
                "desc": "How about hanging a colorful ______ on the living room wall?",
                "promptB1": "There is a lovely ______ of Ha Long Bay between the two clocks.",
                "hintNuance": "A painting, drawing, or photograph hung on a wall.",
                "examples": [
                        "I have a picture in my living room.",
                        "How about putting a picture on the wall?",
                        "The picture is hanging right between the two round clocks."
                ],
                "note": "Phát âm /ˈpɪktʃə(r)/."
        },
        {
                "id": "lgh_23",
                "format": "cloze",
                "word": "hall",
                "ipa": "/hɔːl/",
                "pos": "noun",
                "vi": "hành lang",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/23hall.jpg",
                "img": "hall",
                "desc": "Walk through the front door into the long ______ to reach the stairs.",
                "promptB1": "Leave your muddy shoes neatly in the ______ before entering the living room.",
                "hintNuance": "The entrance passage connecting rooms inside a house.",
                "examples": [
                        "There is a meeting room down the hall from my office.",
                        "There is a red carpet in the hall.",
                        "She walked down the hall and opened the door to her bedroom."
                ],
                "note": "2 chữ 'l' ('hall'), khác với 'wall' (bức tường)."
        },
        {
                "id": "lgh_24",
                "format": "cloze",
                "word": "toilet",
                "ipa": "/ˈtɔɪlət/",
                "pos": "noun",
                "vi": "nhà vệ sinh",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/24toilet.jpg",
                "img": "",
                "desc": "There is a sink, a shower, and one ______ in our bathroom.",
                "promptB1": "Every floor in this small hotel has its own clean ______ and shower.",
                "hintNuance": "A bathroom fixture or restroom.",
                "examples": [
                        "I have one toilet in my bathroom.",
                        "The toilet in our house is always clean.",
                        "There is a small window right above the toilet in the bathroom."
                ],
                "note": "Viết đúng thứ tự nguyên âm 'oi' ('toilet')."
        },
        {
                "id": "lgh_25",
                "format": "cloze",
                "word": "sofa",
                "ipa": "/ˈsəʊfə/",
                "pos": "noun",
                "vi": "ghế sofa",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/25sofa.jpg",
                "img": "sofa",
                "desc": "Three people can sit comfortably together on the soft ______ in front of the TV.",
                "promptB1": "An armchair is for one person, whereas a long ______ fits the whole family.",
                "hintNuance": "A long, soft seat in the living room.",
                "examples": [
                        "My house has two sofas.",
                        "I have a sofa and a television.",
                        "There are three colorful pillows on our living room sofa."
                ],
                "note": "Khác với 'armchair' (ghế bành 1 người)."
        },
        {
                "id": "lgh_26",
                "format": "cloze",
                "word": "television",
                "ipa": "/ˈtelɪvɪʒn/",
                "pos": "noun",
                "vi": "tivi, truyền hình, vô tuyến",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/26television.jpg",
                "img": "",
                "desc": "Our family watches cartoons and the evening news on the ______.",
                "promptB1": "There is a large ______ on the wall opposite our living room sofa.",
                "hintNuance": "The full word for 'TV'.",
                "examples": [
                        "I have a sofa and a television.",
                        "My brother has a television in his room.",
                        "We don't watch television late at night on school days."
                ],
                "note": "Viết tắt thông dụng là 'TV'."
        },
        {
                "id": "lgh_27",
                "format": "cloze",
                "word": "grandmother",
                "ipa": "/ˈɡrænmʌðə(r)/",
                "pos": "noun",
                "vi": "bà (nội/ ngoại)",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/27grandmother.jpg",
                "img": "",
                "desc": "My mother's mother is my ______. Her house is in Ha Noi.",
                "promptB1": "Every Lunar New Year, we visit our ______ and help her decorate the house.",
                "hintNuance": "The mother of your father or mother.",
                "examples": [
                        "My grandmother's house is in Hanoi.",
                        "My grandmother bakes delicious cakes in the kitchen.",
                        "We love listening to old stories from our grandmother on Sundays."
                ],
                "note": "Cũng hay gọi thân mật là 'grandma'."
        },
        {
                "id": "lgh_28",
                "format": "cloze",
                "word": "desk",
                "ipa": "/desk/",
                "pos": "noun",
                "vi": "bàn có ngăn kéo",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/28desk.jpg",
                "img": "",
                "desc": "I do my English homework every evening at my study ______.",
                "promptB1": "There is a computer, a lamp, and a stack of notebooks on my sister's ______.",
                "hintNuance": "A table with drawers where you study or work.",
                "examples": [
                        "This is my sister's desk.",
                        "My study desk is next to the window.",
                        "Keep your school books neat on your desk after studying."
                ],
                "note": "Khác 'table' (bàn ăn/bàn chung không ngăn kéo)."
        },
        {
                "id": "lgh_29",
                "format": "cloze",
                "word": "uncle",
                "ipa": "/ˈʌŋkl/",
                "pos": "noun",
                "vi": "chú/ cậu/ bác trai",
                "imageUrl": "",
                "img": "",
                "desc": "My cousin's dad is my ______. He lives near our house.",
                "promptB1": "My father's younger brother is my ______, and he is a great cook.",
                "hintNuance": "The brother of your father or mother, or the husband of your aunt.",
                "examples": [
                        "My cousin's dad is my uncle.",
                        "My uncle lives in a big town house.",
                        "Next Sunday, my uncle and aunt are coming to our house for dinner."
                ],
                "note": "Đuôi '-cle' ('uncle'), không viết 'unkle'."
        },
        {
                "id": "lgh_30",
                "format": "cloze",
                "word": "small",
                "ipa": "/smɔːl/",
                "pos": "adjective",
                "vi": "nhỏ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/30small.jpg",
                "img": "",
                "desc": "Nam's house isn't big; it is quite ______, with only two rooms.",
                "promptB1": "Even though my bedroom is ______, it feels very bright and comfortable.",
                "hintNuance": "Not large in size (opposite of 'big').",
                "examples": [
                        "Nam's house is small.",
                        "There is a small clock on my desk.",
                        "My family lives in a small but very tidy apartment."
                ],
                "note": "Trái nghĩa với 'big' hoặc 'large'."
        },
        {
                "id": "lgh_31",
                "format": "cloze",
                "word": "mum",
                "ipa": "/mʌm/",
                "pos": "noun",
                "vi": "mẹ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0816/mom.png",
                "img": "",
                "desc": "______, are you home? I'm back from school!",
                "promptB1": "My ______ puts all the clean bowls and chopsticks into the kitchen cupboard.",
                "hintNuance": "Friendly British English word for 'mother' (3 letters).",
                "examples": [
                        "Mum, are you home?",
                        "Mum is cooking dinner in the kitchen.",
                        "My mum always keeps our living room neat and welcoming."
                ],
                "note": "Anh–Anh viết 'mum', Anh–Mỹ viết 'mom'."
        },
        {
                "id": "lgh_32",
                "format": "cloze",
                "word": "chopsticks",
                "ipa": "/ˈtʃɒpstɪks/",
                "pos": "noun",
                "vi": "đôi đũa",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/32chopsticks.jpg",
                "img": "",
                "desc": "In Viet Nam, we usually eat rice and noodles with a pair of ______.",
                "promptB1": "I have just bought these new ceramic bowls and wooden ______ for the dining room.",
                "hintNuance": "Two thin wooden or bamboo sticks used for eating Asian food.",
                "examples": [
                        "I have bought these new bowls and chopsticks.",
                        "Put the bowls and chopsticks on the dining table.",
                        "My little brother is learning how to hold chopsticks properly."
                ],
                "note": "Thường dùng ở dạng số nhiều có 's' ('chopsticks')."
        },
        {
                "id": "lgh_33",
                "format": "cloze",
                "word": "bowl",
                "ipa": "/bəʊl/",
                "pos": "noun",
                "vi": "bát",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/33bowl.jpg",
                "img": "",
                "desc": "Please pass me a clean ______ so I can have some hot noodle soup.",
                "promptB1": "Put the fruit in that round glass ______ in the middle of the table.",
                "hintNuance": "A deep round dish used for soup, rice, or cereal.",
                "examples": [
                        "My house has a lot of bowls.",
                        "There is a bowl of hot soup on the table.",
                        "After dinner, we wash every plate and bowl in the dishwasher."
                ],
                "note": "Không nhầm chính tả với 'ball' (quả bóng)."
        },
        {
                "id": "lgh_34",
                "format": "cloze",
                "word": "on",
                "ipa": "/ɒn/",
                "pos": "preposition",
                "vi": "ở trên",
                "imageUrl": "https://media.istockphoto.com/id/1201056222/photo/cat-on-armchair.jpg?s=612x612&w=0&k=20&c=Td3e7QEH5qKaNqEQSKL7hgmVLQFcr27Da1a6C-6Xhoc=",
                "img": "",
                "desc": "The grey cat is sitting ______ the chair.",
                "promptB1": "The grey cat is sitting ______ the chair.",
                "hintNuance": "Touching and supported by the top surface of something (2 letters).",
                "examples": [
                        "The dog is on the chair.",
                        "The school bag is on the table.",
                        "There are two family photos on the living room wall."
                ],
                "note": "Dùng cho bề mặt (on the table, on the wall).",
                "lockedPrompt": true,
                "imageCaption": "A grey cat sitting on a grey armchair."
        },
        {
                "id": "lgh_35",
                "format": "cloze",
                "word": "in front of",
                "ipa": "/ɪn frʌnt əv/",
                "pos": "preposition",
                "vi": "ở trước",
                "imageUrl": "https://images.pexels.com/photos/38347544/pexels-photo-38347544/free-photo-of-happy-dog-sitting-on-rustic-wooden-porch.jpeg?cs=tinysrgb&dpr=1&w=500",
                "img": "",
                "desc": "The happy dog is sitting ______ the front door of the house.",
                "promptB1": "The happy dog is sitting ______ the front door of the house.",
                "hintNuance": "Directly ahead of something (3 words; opposite of 'behind').",
                "examples": [
                        "The dog is in front of the house.",
                        "The cat is in front of the computer.",
                        "There is a sunny swimming pool in front of the house."
                ],
                "note": "Nhớ viết đủ 3 từ 'in front of'.",
                "lockedPrompt": true,
                "imageCaption": "A happy dog sitting in front of the wooden front door of a house."
        },
        {
                "id": "lgh_36",
                "format": "cloze",
                "word": "between",
                "ipa": "/bɪˈtwiːn/",
                "pos": "preposition",
                "vi": "ở giữa",
                "imageUrl": "https://st.hzcdn.com/simgs/dc22287b0a6e3a02_9-3252/_.jpg",
                "img": "",
                "desc": "The fireplace is ______ the two white chairs.",
                "promptB1": "The fireplace is ______ the two white chairs.",
                "hintNuance": "In the middle space separating two things.",
                "examples": [
                        "The cat is between the lamp and the chair.",
                        "My study desk is between the bed and the window.",
                        "The picture is hanging between the two clocks."
                ],
                "note": "Thường đi với cấu trúc 'between A and B'.",
                "lockedPrompt": true,
                "imageCaption": "A fireplace located between two white armchairs in a living room."
        },
        {
                "id": "lgh_37",
                "format": "cloze",
                "word": "under",
                "ipa": "/ˈʌndə(r)/",
                "pos": "preposition",
                "vi": "ở dưới",
                "imageUrl": "https://media.istockphoto.com/id/2147678275/photo/cute-cat-in-the-living-room.jpg?s=612x612&w=0&k=20&c=LWPgDMTKCBKeZFd6HptYwp4Ii4oFCa4RraRGJHcf4DA=",
                "img": "",
                "desc": "The cat is sitting ______ the table.",
                "promptB1": "The cat is sitting ______ the table.",
                "hintNuance": "Directly below or beneath something.",
                "examples": [
                        "The cat is under the lamp.",
                        "The cap is under the pillow.",
                        "I put my bag under the bed before going to sleep."
                ],
                "note": "Trái nghĩa với 'on' / 'above'.",
                "lockedPrompt": true,
                "imageCaption": "A black-and-white cat sitting under a small living room table."
        },
        {
                "id": "lgh_38",
                "format": "cloze",
                "word": "wall",
                "ipa": "/wɔːl/",
                "pos": "noun",
                "vi": "tường",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/38wall.jpg",
                "img": "",
                "desc": "How about putting a family photo on the ______?",
                "promptB1": "My bedroom ______ is painted light blue, with two posters next to the clock.",
                "hintNuance": "The upright flat surface that forms the sides of a room.",
                "examples": [
                        "How about putting a picture on the wall?",
                        "There are two family photos on the wall.",
                        "There is an air-conditioner high up on the bedroom wall."
                ],
                "note": "Khác với 'hall' (hành lang)."
        },
        {
                "id": "lgh_39",
                "format": "cloze",
                "word": "department store",
                "ipa": "/dɪˈpɑːrt.mənt ˌstɔːr/",
                "pos": "noun",
                "vi": "cửa hàng bách hóa",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294865400-548301433746947-1063235573889733521-n.jpg",
                "img": "department_store",
                "desc": "Let's go to the ______ near our house to buy new lamps and pillows.",
                "promptB1": "You can buy clothes, toys, and home items under one giant roof at a ______ (2 words).",
                "hintNuance": "A very large shop divided into many sections (2 words).",
                "examples": [
                        "Let's go to the department store to buy one.",
                        "There is a big department store near our house.",
                        "My family visits the department store every Sunday afternoon."
                ],
                "note": "Viết tách 2 từ ('department store')."
        },
        {
                "id": "lgh_40",
                "format": "cloze",
                "word": "school bag",
                "ipa": "/ˈskuːl.bæɡ/",
                "pos": "noun",
                "vi": "cái cặp",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/40school-bag.jpg",
                "img": "",
                "desc": "I pack my textbooks and pencil case into my ______ every evening.",
                "promptB1": "My heavy ______ is sitting on the table next to my computer (2 words).",
                "hintNuance": "The bag you carry books in to school (2 words).",
                "examples": [
                        "The school bag is on the table.",
                        "My school bag is under the bed.",
                        "Don't forget to put your English notebook in your school bag."
                ],
                "note": "Có thể viết tách 'school bag' hoặc liền 'schoolbag'."
        },
        {
                "id": "lgh_41",
                "format": "cloze",
                "word": "clock",
                "ipa": "/klɑːk/",
                "pos": "noun",
                "vi": "đồng hồ treo tường",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294877895-1089320141674135-5818652630641562102-n.jpg",
                "img": "",
                "desc": "Look at the round ______ on the wall to check what time it is.",
                "promptB1": "There is a round ______ on the wall showing the exact time.",
                "hintNuance": "A device on a wall or table that tells the time.",
                "examples": [
                        "The picture is between the clocks.",
                        "There is a big round clock on the living room wall.",
                        "My alarm clock wakes me up at six every morning."
                ],
                "note": "Phân biệt: 'clock' (đồng hồ treo tường/để bàn), 'watch' (đồng hồ đeo tay)."
        },
        {
                "id": "lgh_42",
                "format": "cloze",
                "word": "computer",
                "ipa": "/kəmˈpjuːtə(r)/",
                "pos": "noun",
                "vi": "máy tính",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/42computer.png",
                "img": "",
                "desc": "I use the ______ on my desk to study English online.",
                "promptB1": "Our playful cat loves sitting right in front of the ______ screen.",
                "hintNuance": "An electronic machine with a screen and keyboard.",
                "examples": [
                        "The cat is in front of the computer.",
                        "There is a new computer on my study desk.",
                        "My sister uses her computer to draw pictures for school projects."
                ],
                "note": "Chú ý âm tiết thứ 2 đọc mạnh: /kəmˈpjuːtə(r)/."
        },
        {
                "id": "lgh_43",
                "format": "cloze",
                "word": "pillow",
                "ipa": "/ˈpɪləʊ/",
                "pos": "noun",
                "vi": "gối",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/43pillow.jpg",
                "img": "",
                "desc": "I rest my head on a soft white ______ when I go to sleep.",
                "promptB1": "Haha! Your missing blue cap was hiding under the ______ all along.",
                "hintNuance": "A soft cushion you put your head on in bed.",
                "examples": [
                        "The cap is under the pillow.",
                        "There are two soft pillows on my bed.",
                        "My mother bought three colorful pillows for the living room sofa."
                ],
                "note": "2 chữ 'l' ('pillow')."
        },
        {
                "id": "lgh_44",
                "format": "cloze",
                "word": "window",
                "ipa": "/ˈwɪndəʊ/",
                "pos": "noun",
                "vi": "cửa sổ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/44window_1.jpg",
                "img": "",
                "desc": "Please open the ______ to let fresh air and sunlight into the room.",
                "promptB1": "My study desk stands right next to the big ______ overlooking the garden.",
                "hintNuance": "A glass opening in a wall that lets in light and air.",
                "examples": [
                        "There is a big window in this room.",
                        "My desk is between the bed and the window.",
                        "Every morning, I open the bedroom window to hear the birds sing."
                ],
                "note": "Kết thúc bằng '-ow' ('window')."
        },
        {
                "id": "lgh_45",
                "format": "cloze",
                "word": "middle",
                "ipa": "/ˈmɪdl/",
                "pos": "noun",
                "vi": "ở giữa",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/45middle.png",
                "img": "",
                "desc": "There is a table in the ______ of the room.",
                "promptB1": "There is a table in the ______ of the room.",
                "hintNuance": "The center point of a space (used in 'in the ______ of').",
                "examples": [
                        "A table in the middle of the room.",
                        "There is a big sofa in the middle of our living room.",
                        "A round dining table stands in the middle of the room with six chairs."
                ],
                "note": "Thường dùng cụm 'in the middle of' (ở chính giữa của...).",
                "lockedPrompt": true,
                "imageCaption": "A table in the middle of a room (Loigiaihay 45middle.png: 'A table in the middle of the room.')"
        },
        {
                "id": "lgh_46",
                "format": "cloze",
                "word": "family",
                "ipa": "/ˈfæməli/",
                "pos": "noun",
                "vi": "gia đình",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/46family.jpg",
                "img": "",
                "desc": "There are four people in my ______: my parents, my sister, and me.",
                "promptB1": "There are two smiling ______ photos hanging on our living room wall.",
                "hintNuance": "Parents, children, and relatives living together.",
                "examples": [
                        "There are two family photos on the wall.",
                        "There are four people in my family.",
                        "Every evening, my whole family eats dinner together happily."
                ],
                "note": "Số nhiều đổi 'y' thành 'ies' ('families')."
        },
        {
                "id": "lgh_47",
                "format": "cloze",
                "word": "letter",
                "ipa": "/ˈletə(r)/",
                "pos": "noun",
                "vi": "bức thư",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/47letter.jpg",
                "img": "",
                "desc": "Is Nick sending an email or a handwritten ______ to his friend?",
                "promptB1": "My cousin in Da Lat wrote me a long ______ about his strange hotel room.",
                "hintNuance": "A written message sent on paper in an envelope.",
                "examples": [
                        "Is it an email or a letter?",
                        "I received a nice letter from my cousin.",
                        "She wrote a short letter to describe her new apartment."
                ],
                "note": "2 chữ 't' ('letter')."
        },
        {
                "id": "lgh_48",
                "format": "cloze",
                "word": "who",
                "ipa": "/huː/",
                "pos": "pronoun",
                "vi": "ai",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0816/who.jpg",
                "img": "",
                "desc": "______ is Nick staying in Da Lat with? — With his parents.",
                "promptB1": "______ likes the kitchen the best in your family? — My grandfather!",
                "hintNuance": "Question word used to ask about a person (3 letters).",
                "examples": [
                        "Who is Nick in Da Lat with?",
                        "Who lives in that big townhouse?",
                        "Who helped you decorate your bedroom wall?"
                ],
                "note": "Âm 'w' câm, phát âm /huː/."
        },
        {
                "id": "lgh_49",
                "format": "cloze",
                "word": "hotel",
                "ipa": "/həʊˈtel/",
                "pos": "noun",
                "vi": "khách sạn",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/49hotel.jpg",
                "img": "",
                "desc": "Nick is staying at the Crazy House ______ in Da Lat during his holiday.",
                "promptB1": "How many themed rooms are there in that famous ______?",
                "hintNuance": "A building where travellers pay to stay in rooms.",
                "examples": [
                        "How many rooms are there in the hotel?",
                        "We stayed in a cozy hotel in Da Lat.",
                        "Every room in the Crazy House hotel has a different animal theme."
                ],
                "note": "Trọng âm rơi vào âm tiết thứ 2: /həʊˈtel/."
        },
        {
                "id": "lgh_50",
                "format": "cloze",
                "word": "put",
                "ipa": "/pʊt/",
                "pos": "verb",
                "vi": "để, đặt",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0816/put.jpg",
                "img": "",
                "desc": "I always ______ my school bag under my desk after coming home.",
                "promptB1": "Where should we ______ this new lamp? Next to the sofa or on the desk?",
                "hintNuance": "To move or place something in a particular spot (3 letters).",
                "examples": [
                        "I put my bag under the bed.",
                        "Please put the clean bowls in the cupboard.",
                        "How about putting a colorful picture on the bedroom wall?"
                ],
                "note": "Quá khứ vẫn là 'put' (put – put – put)."
        },
        {
                "id": "lgh_51",
                "format": "cloze",
                "word": "wardrobe",
                "ipa": "/ˈwɔːdrəʊb/",
                "pos": "noun",
                "vi": "tủ quần áo",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/51wardrobe.jpg",
                "img": "wardrobe",
                "desc": "Please hang your clean school uniform inside the tall ______.",
                "promptB1": "There is a wooden ______ next to the window where I keep all my jackets.",
                "hintNuance": "A tall bedroom cabinet for hanging clothes.",
                "examples": [
                        "There's a wardrobe.",
                        "My clean uniforms are hanging in the wardrobe.",
                        "There is a tall brown wardrobe next to my bed."
                ],
                "note": "Không nhầm với 'cupboard' (tủ bát đĩa trong bếp)."
        },
        {
                "id": "lgh_52",
                "format": "cloze",
                "word": "shark",
                "ipa": "/ʃɑːk/",
                "pos": "noun",
                "vi": "cá mập",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/52shark.jpg",
                "img": "",
                "desc": "A ______ is a large ocean fish with sharp teeth.",
                "promptB1": "In the ocean, a ______ is a fast predator with sharp teeth.",
                "hintNuance": "A large sea creature with sharp teeth (appears in Unit 2 Skills 1).",
                "examples": [
                        "There's a big shark at the door.",
                        "My brother drew a funny blue shark on his poster.",
                        "In Nick's hotel room, there is a giant wooden shark near the door."
                ],
                "note": "Âm 'sh' cong môi (/ʃɑːk/)."
        },
        {
                "id": "lgh_53",
                "format": "cloze",
                "word": "people",
                "ipa": "/ˈpiːpl/",
                "pos": "noun",
                "vi": "người",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/292605595-1006081316757442-7796382001773837141-n.jpg",
                "img": "",
                "desc": "There are four ______ in my family.",
                "promptB1": "How many ______ live in your grandparents' country house?",
                "hintNuance": "Plural noun for 'person' (never add '-s').",
                "examples": [
                        "There are four people in my family.",
                        "Many people visit the department store on weekends.",
                        "Five people can sit comfortably around our dining room table."
                ],
                "note": "Danh từ số nhiều bất quy tắc — KHÔNG thêm 's' và đi với 'There are'."
        },
        {
                "id": "lgh_54",
                "format": "cloze",
                "word": "brother",
                "ipa": "/ˈbrʌðə(r)/",
                "pos": "noun",
                "vi": "anh/ em trai",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/54brother.jpg",
                "img": "",
                "desc": "My older ______ has a small television in his bedroom.",
                "promptB1": "I live with my parents and my younger ______, who loves building Lego houses.",
                "hintNuance": "A boy or man who has the same parents as you.",
                "examples": [
                        "My brother has a TV.",
                        "I live with my parents and younger brother.",
                        "My older brother always helps me tidy up my bookshelf."
                ],
                "note": "Phát âm âm /ð/ ở giữa ('brother')."
        },
        {
                "id": "lgh_55",
                "format": "cloze",
                "word": "bookshelf",
                "ipa": "/ˈbʊkʃelf/",
                "pos": "noun",
                "vi": "giá sách",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/55bookshelf.jpg",
                "img": "",
                "desc": "There are many picture books on the ______ above my desk.",
                "promptB1": "She has a tall wooden ______ filled with English stories and comic books.",
                "hintNuance": "A piece of furniture with flat boards for holding books.",
                "examples": [
                        "She has a big bookshelf.",
                        "There are many picture books on the bookshelf above my desk.",
                        "Our dog loves hiding behind the wooden bookshelf."
                ],
                "note": "Số nhiều đổi 'f' thành 'ves' ('bookshelves')."
        },
        {
                "id": "lgh_56",
                "format": "cloze",
                "word": "grandfather",
                "ipa": "/ˈɡrænfɑːðə(r)/",
                "pos": "noun",
                "vi": "ông (nội/ ngoại)",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294767551-374511141453279-7582287225694529481-n.jpg",
                "img": "",
                "desc": "My father's dad is my ______. He likes the kitchen the best!",
                "promptB1": "My ______ sits in his favorite armchair reading the newspaper every morning.",
                "hintNuance": "The father of your father or mother.",
                "examples": [
                        "My grandfather likes the kitchen the best.",
                        "My grandfather grows flowers in front of our house.",
                        "Every Sunday, my grandfather tells us fun stories in the living room."
                ],
                "note": "Cũng hay gọi thân mật là 'grandpa'."
        },
        {
                "id": "lgh_57",
                "format": "cloze",
                "word": "daughter",
                "ipa": "/ˈdɔːtə(r)/",
                "pos": "noun",
                "vi": "con gái (ruột)",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294680993-458614899136913-6096536479387565573-n.jpg",
                "img": "",
                "desc": "My aunt has a little ______ named Vy.",
                "promptB1": "Mrs. Hoa's ______ is a bright Grade 6 student who loves drawing houses.",
                "hintNuance": "Someone's female child.",
                "examples": [
                        "My aunt has a daughter named Vy.",
                        "Their daughter has a tidy pink bedroom.",
                        "My uncle and aunt have one son and one daughter."
                ],
                "note": "Cụm 'gh' câm, phát âm /ˈdɔːtə(r)/."
        },
        {
                "id": "lgh_58",
                "format": "cloze",
                "word": "draw",
                "ipa": "/drɔː/",
                "pos": "verb",
                "vi": "vẽ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/58draw.jpg",
                "img": "",
                "desc": "For our Unit 2 project, let's ______ our own strange house with colored pencils!",
                "promptB1": "Can you ______ a map of your dream bedroom and label all the furniture?",
                "hintNuance": "To make a picture using a pencil or pen (4 letters).",
                "examples": [
                        "Draw your own strange house.",
                        "I love to draw pictures of tree houses.",
                        "In Art class, we draw our favorite rooms and share them with friends."
                ],
                "note": "Khác 'drawer' (ngăn kéo)."
        },
        {
                "id": "lgh_59",
                "format": "cloze",
                "word": "strange",
                "ipa": "/streɪndʒ/",
                "pos": "adjective",
                "vi": "lạ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0816/strange.png",
                "img": "",
                "desc": "Look at that house shaped like a giant boot — it is a very ______ house!",
                "promptB1": "The Crazy House in Da Lat is famous for its ______ rooms and winding stairs.",
                "hintNuance": "Unusual or surprising in appearance.",
                "examples": [
                        "This is a strange house.",
                        "Draw your own strange house for the project.",
                        "There is a strange lamp shaped like a mushroom in his bedroom."
                ],
                "note": "Phát âm /streɪndʒ/ (âm 'a' đọc /eɪ/)."
        },
        {
                "id": "lgh_60",
                "format": "cloze",
                "word": "decorate",
                "ipa": "/ˈdekəreɪt/",
                "pos": "verb",
                "vi": "trang trí",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294670602-758327555290075-7713143080675326312-n.jpg",
                "img": "",
                "desc": "They ______ the wedding car with ribbons and colorful flowers.",
                "promptB1": "Before a celebration, people ______ rooms or cars with ribbons and flowers.",
                "hintNuance": "To make a room or object look prettier by adding nice things.",
                "examples": [
                        "They decorate the wedding car with ribbons and flowers.",
                        "I decorate my bedroom wall with posters.",
                        "We love to decorate our house with bright lanterns during holidays."
                ],
                "note": "Trọng âm rơi vào âm tiết đầu: /ˈdekəreɪt/."
        },
        {
                "id": "lgh_61",
                "format": "cloze",
                "word": "furniture",
                "ipa": "/ˈfɜːnɪtʃə(r)/",
                "pos": "noun (uncountable)",
                "vi": "nội thất",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/61furniture.jpg",
                "img": "furniture",
                "desc": "Tables, chairs, sofas, and wardrobes are all kinds of ______. (uncountable noun)",
                "promptB1": "There isn't much ______ in my room, so it always feels spacious and neat.",
                "hintNuance": "Uncountable collective noun for tables, beds, chairs, and sofas.",
                "examples": [
                        "They have a lot of antique furniture.",
                        "There is some new wooden furniture in our living room.",
                        "We went to the department store to buy modern furniture for our flat."
                ],
                "note": "Danh từ KHÔNG đếm được — KHÔNG thêm 's' và luôn đi với 'There is'."
        },
        {
                "id": "lgh_62",
                "format": "cloze",
                "word": "messy",
                "ipa": "/ˈmesi/",
                "pos": "adjective",
                "vi": "lộn xộn, bừa bộn",
                "imageUrl": "",
                "img": "messy",
                "desc": "Lan’s room is very ______ because she never cleans up her books and toys.",
                "promptB1": "After tidying, your desk is neat; before tidying, it looks really ______.",
                "hintNuance": "Untidy, with clothes and toys scattered everywhere (opposite of 'tidy').",
                "examples": [
                        "My bedroom is messy.",
                        "Lan's room is very messy because she never cleans up her books and toys.",
                        "Whenever my study desk gets messy, I put my books back on the bookshelf."
                ],
                "note": "2 chữ 's' ('messy', không viết 'mesy')."
        }




      ],

      stage1Advanced: [
        {
                "id": "adv_1",
                "format": "cloze",
                "word": "balcony",
                "ipa": "/ˈbælkəni/",
                "pos": "noun",
                "vi": "ban công",
                "imageUrl": "",
                "img": "",
                "desc": "Our flat has a sunny ______ where my mum grows roses and herbs.",
                "hintNuance": "A small outdoor platform built on the outside wall of an upper floor.",
                "examples": [
                        "There is a small balcony outside my bedroom.",
                        "We drink tea on the balcony in the evening.",
                        "My mother grows colorful flowers in pots along our sunny balcony."
                ],
                "note": "Số nhiều đổi 'y' thành 'ies' ('balconies')."
        },
        {
                "id": "adv_2",
                "format": "cloze",
                "word": "attic",
                "ipa": "/ˈætɪk/",
                "pos": "noun",
                "vi": "gác mái",
                "imageUrl": "",
                "img": "attic",
                "desc": "We store old suitcases and family boxes up in the ______ right under the roof.",
                "hintNuance": "The top space directly underneath the sloping roof of a house.",
                "examples": [
                        "There are old boxes in the attic.",
                        "Our attic has a small round window.",
                        "Last weekend, my dad found his childhood guitar hidden up in the attic."
                ],
                "note": "2 chữ 't', kết thúc bằng 'c' ('attic', không thêm 'k')."
        },
        {
                "id": "adv_3",
                "format": "cloze",
                "word": "basement",
                "ipa": "/ˈbeɪsmənt/",
                "pos": "noun",
                "vi": "tầng hầm",
                "imageUrl": "",
                "img": "",
                "desc": "The room built completely underground below the first floor is called the ______.",
                "hintNuance": "A floor or room below ground level (opposite of 'attic').",
                "examples": [
                        "We keep our bicycles in the basement.",
                        "The basement stays cool even in summer.",
                        "My uncle turned his spacious basement into a quiet home cinema."
                ],
                "note": "Trái nghĩa vị trí với 'attic' (gác mái)."
        },
        {
                "id": "adv_4",
                "format": "cloze",
                "word": "garage",
                "ipa": "/ˈɡærɑːʒ/",
                "pos": "noun",
                "vi": "nhà để xe",
                "imageUrl": "",
                "img": "",
                "desc": "My father parks his motorbike and car safely inside the ______ every night.",
                "hintNuance": "A building or attached space for parking vehicles.",
                "examples": [
                        "The car is in the garage.",
                        "There is a workbench inside our garage.",
                        "When it rains heavily, we always park our bicycles in the garage."
                ],
                "note": "Tránh nhầm với 'garbage' (rác thải)."
        },
        {
                "id": "adv_5",
                "format": "cloze",
                "word": "ceiling",
                "ipa": "/ˈsiːlɪŋ/",
                "pos": "noun",
                "vi": "trần nhà",
                "imageUrl": "",
                "img": "",
                "desc": "Look up! There is a white electric fan hanging from the ______.",
                "hintNuance": "The inside top surface of a room (above your head).",
                "examples": [
                        "The ceiling is painted white.",
                        "There is a ceiling fan in my classroom.",
                        "My little sister stuck glow-in-the-dark stars all over her bedroom ceiling."
                ],
                "note": "Phân biệt: 'ceiling' (mặt trần bên trong) vs 'roof' (mái nhà bên ngoài)."
        },
        {
                "id": "adv_6",
                "format": "cloze",
                "word": "chimney",
                "ipa": "/ˈtʃɪmni/",
                "pos": "noun",
                "vi": "ống khói",
                "imageUrl": "",
                "img": "",
                "desc": "In winter, white smoke rises out of the brick ______ on top of the roof.",
                "hintNuance": "A vertical pipe on a roof that carries smoke out from a fireplace.",
                "examples": [
                        "Smoke comes out of the chimney.",
                        "The old cottage has a red brick chimney.",
                        "In fairy tales, Santa Claus climbs down the chimney on Christmas Eve."
                ],
                "note": "Số nhiều thêm 's' ('chimneys')."
        },
        {
                "id": "adv_7",
                "format": "cloze",
                "word": "fireplace",
                "ipa": "/ˈfaɪəpleɪs/",
                "pos": "noun",
                "vi": "lò sưởi",
                "imageUrl": "",
                "img": "",
                "desc": "On freezing mountain nights, the family sits warmly around the ______.",
                "hintNuance": "A brick or stone space in a wall where you light a fire to warm a room.",
                "examples": [
                        "There is a cozy fireplace in the living room.",
                        "We hang stockings above the fireplace.",
                        "In cold countries, a warm fireplace is the heart of the living room."
                ],
                "note": "Viết liền 1 từ ghép ('fire' + 'place')."
        },
        {
                "id": "adv_8",
                "format": "cloze",
                "word": "curtain",
                "ipa": "/ˈkɜːtn/",
                "pos": "noun",
                "vi": "rèm cửa",
                "imageUrl": "",
                "img": "",
                "desc": "Please pull the ______ closed so the bright afternoon sun doesn't shine on my screen.",
                "hintNuance": "A piece of cloth hung across a window to block light.",
                "examples": [
                        "Close the bedroom curtains before sleeping.",
                        "There are blue curtains next to the window.",
                        "Every morning, I pull open the curtains to let fresh sunlight into my room."
                ],
                "note": "Thường dùng ở số nhiều 'curtains' (cặp rèm cửa)."
        },
        {
                "id": "adv_9",
                "format": "cloze",
                "word": "cushion",
                "ipa": "/ˈkʊʃn/",
                "pos": "noun",
                "vi": "gối tựa (ghế sofa)",
                "imageUrl": "",
                "img": "",
                "desc": "There are four colorful square ______s on our living room sofa.",
                "hintNuance": "A decorative soft pad placed on a sofa or armchair (not for sleeping in bed).",
                "examples": [
                        "Put the yellow cushion on the sofa.",
                        "This velvet cushion feels very soft.",
                        "My aunt sewed two handmade cushions to decorate her new armchair."
                ],
                "note": "Phân biệt: 'cushion' (gối tựa sofa) vs 'pillow' (gối nằm trên giường)."
        },
        {
                "id": "adv_10",
                "format": "cloze",
                "word": "carpet",
                "ipa": "/ˈkɑːpɪt/",
                "pos": "noun",
                "vi": "thảm trải sàn",
                "imageUrl": "",
                "img": "",
                "desc": "Take off your muddy shoes before stepping on the clean ______ in the living room!",
                "hintNuance": "A thick woven floor covering that keeps your feet warm.",
                "examples": [
                        "There is a red carpet in the hall.",
                        "Our cat loves napping on the soft carpet.",
                        "A thick wool carpet keeps the wooden floor warm during chilly winter mornings."
                ],
                "note": "Tương tự 'rug' (thảm nhỏ), 'carpet' thường là thảm lớn phủ sàn."
        },
        {
                "id": "adv_11",
                "format": "cloze",
                "word": "mattress",
                "ipa": "/ˈmætrəs/",
                "pos": "noun",
                "vi": "nệm, đệm giường",
                "imageUrl": "",
                "img": "",
                "desc": "My new bed is super comfortable because it has a thick, soft ______.",
                "hintNuance": "The large soft rectangular pad that rests on a bed frame.",
                "examples": [
                        "This mattress is very soft.",
                        "We bought a new mattress for the guest bedroom.",
                        "A good mattress helps you sleep deeply after a long day at school."
                ],
                "note": "2 chữ 't' và 2 chữ 's' ('mattress')."
        },
        {
                "id": "adv_12",
                "format": "cloze",
                "word": "blanket",
                "ipa": "/ˈblæŋkɪt/",
                "pos": "noun",
                "vi": "chăn, mền",
                "imageUrl": "",
                "img": "",
                "desc": "It is chilly tonight, so pull the warm ______ over yourself before sleeping.",
                "hintNuance": "A warm cloth cover you put over yourself on a bed.",
                "examples": [
                        "Fold your blanket neatly every morning.",
                        "There is a thick wool blanket on my bed.",
                        "On rainy evenings, I wrap myself in a warm blanket and read a novel."
                ],
                "note": "Đừng nhầm với 'basket' (cái giỏ)."
        },
        {
                "id": "adv_13",
                "format": "cloze",
                "word": "air-conditioner",
                "ipa": "/ˈeə kəndɪʃənə(r)/",
                "pos": "noun",
                "vi": "máy điều hòa",
                "imageUrl": "",
                "img": "air_conditioner",
                "desc": "It is 38°C outside, so let's turn on the ______ in the living room.",
                "hintNuance": "A wall machine that cools the air inside a room.",
                "examples": [
                        "There is an air-conditioner in my bedroom.",
                        "Turn off the air-conditioner when you leave the room.",
                        "To save electricity, we set the air-conditioner to 26 degrees in summer."
                ],
                "note": "Dùng mạo từ 'an air-conditioner'."
        },
        {
                "id": "adv_14",
                "format": "cloze",
                "word": "microwave",
                "ipa": "/ˈmaɪkrəweɪv/",
                "pos": "noun",
                "vi": "lò vi sóng",
                "imageUrl": "",
                "img": "microwave",
                "desc": "My soup got cold, so I reheated it for one minute in the ______.",
                "hintNuance": "A compact kitchen appliance that heats food very quickly.",
                "examples": [
                        "Heat the soup in the microwave.",
                        "The white microwave sits on the kitchen counter.",
                        "When I get home late from club activities, I warm up dinner in the microwave."
                ],
                "note": "Khác với 'oven' (lò nướng) và 'cooker' (bếp nấu)."
        },
        {
                "id": "adv_15",
                "format": "cloze",
                "word": "freezer",
                "ipa": "/ˈfriːzə(r)/",
                "pos": "noun",
                "vi": "tủ đông / ngăn đá",
                "imageUrl": "",
                "img": "",
                "desc": "Keep the ice cream and ice cubes inside the ______ so they don't melt!",
                "hintNuance": "The freezing cold compartment or appliance below 0°C.",
                "examples": [
                        "Put the ice cream in the freezer.",
                        "There are ice cubes in the freezer.",
                        "We store frozen dumplings and ice cream inside the top freezer."
                ],
                "note": "Phân biệt: 'fridge' (ngăn mát) vs 'freezer' (ngăn đông/tủ đông)."
        },
        {
                "id": "adv_16",
                "format": "cloze",
                "word": "toaster",
                "ipa": "/ˈtəʊstə(r)/",
                "pos": "noun",
                "vi": "máy nướng bánh mì",
                "imageUrl": "",
                "img": "",
                "desc": "Every morning, I make crispy brown bread for breakfast using our electric ______.",
                "hintNuance": "A small kitchen appliance with slots that browns slices of bread.",
                "examples": [
                        "Put two slices of bread in the toaster.",
                        "The toaster popped up with warm golden toast.",
                        "Our silver toaster sits right next to the kettle on the kitchen counter."
                ],
                "note": "Bắt nguồn từ động từ 'toast' (nướng giòn bánh mì)."
        },
        {
                "id": "adv_17",
                "format": "cloze",
                "word": "vacuum cleaner",
                "ipa": "/ˈvækjuəm kliːnə(r)/",
                "pos": "noun",
                "vi": "máy hút bụi",
                "imageUrl": "",
                "img": "",
                "desc": "On Saturday mornings, I use the ______ to suck up dust from the carpet (2 words).",
                "hintNuance": "An electric cleaning machine that pulls dust and dirt off floors.",
                "examples": [
                        "Use the vacuum cleaner on the rug.",
                        "Our robot vacuum cleaner cleans the floor automatically.",
                        "My dad bought a quiet cordless vacuum cleaner to make housework faster."
                ],
                "note": "Viết tách 2 từ; chú ý 2 chữ 'u' trong 'vacuum'."
        },
        {
                "id": "adv_18",
                "format": "cloze",
                "word": "washing machine",
                "ipa": "/ˈwɒʃɪŋ məʃiːn/",
                "pos": "noun",
                "vi": "máy giặt",
                "imageUrl": "",
                "img": "",
                "desc": "A dishwasher cleans plates, whereas a ______ cleans dirty clothes (2 words).",
                "hintNuance": "A home appliance that washes your uniforms and clothes automatically.",
                "examples": [
                        "Put your dirty socks in the washing machine.",
                        "Our washing machine is on the balcony.",
                        "After football practice, I put my muddy jersey straight into the washing machine."
                ],
                "note": "Không nhầm với 'dishwasher' (máy rửa bát)."
        },
        {
                "id": "adv_19",
                "format": "cloze",
                "word": "bookcase",
                "ipa": "/ˈbʊkkeɪs/",
                "pos": "noun",
                "vi": "tủ sách đứng",
                "imageUrl": "",
                "img": "",
                "desc": "A single board on the wall is a shelf, while a tall standing cabinet for books is a ______.",
                "hintNuance": "A tall piece of furniture with several shelves for storing many books.",
                "examples": [
                        "There is a tall wooden bookcase in the study.",
                        "My bookcase is full of science encyclopedias.",
                        "We placed a large oak bookcase right between the desk and the window."
                ],
                "note": "Viết liền 1 từ, có 2 chữ 'k' ('bookcase')."
        },
        {
                "id": "adv_20",
                "format": "cloze",
                "word": "stilt house",
                "ipa": "/stɪlt haʊs/",
                "pos": "noun",
                "vi": "nhà sàn",
                "imageUrl": "",
                "img": "stilt_house",
                "desc": "In mountainous areas of Viet Nam, many families live in a traditional wooden ______ built on tall poles (2 words).",
                "hintNuance": "An elevated traditional home supported by wooden posts above the ground.",
                "examples": [
                        "They live in a stilt house.",
                        "A stilt house stays cool during hot summers.",
                        "My grandparents' wooden stilt house overlooks green terraced rice fields."
                ],
                "note": "Chữ 't' cuối từ 'stilt' — không viết 'still house'."
        },
        {
                "id": "adv_21",
                "format": "cloze",
                "word": "cottage",
                "ipa": "/ˈkɒtɪdʒ/",
                "pos": "noun",
                "vi": "nhà nhỏ ở nông thôn",
                "imageUrl": "",
                "img": "",
                "desc": "My grandparents retired to a charming little ______ surrounded by apple trees in the countryside.",
                "hintNuance": "A small, cozy house in the countryside or a village.",
                "examples": [
                        "They live in a quiet countryside cottage.",
                        "The little cottage has a bright flower garden.",
                        "During summer holidays, we love staying at our grandparents' peaceful cottage."
                ],
                "note": "2 chữ 't' ('cottage')."
        },
        {
                "id": "adv_22",
                "format": "cloze",
                "word": "armchair",
                "ipa": "/ˈɑːmtʃeə(r)/",
                "pos": "noun",
                "vi": "ghế bành",
                "imageUrl": "",
                "img": "armchair",
                "desc": "My grandfather loves reading the newspaper in his soft single-seat ______.",
                "hintNuance": "A comfortable cushioned chair for one person with side armrests.",
                "examples": [
                        "Grandpa sits in the leather armchair.",
                        "There is a reading lamp next to the armchair.",
                        "After school, I curl up in the cozy armchair with my favorite comic book."
                ],
                "note": "Dùng mạo từ 'an armchair'."
        },
        {
                "id": "adv_23",
                "format": "cloze",
                "word": "corridor",
                "ipa": "/ˈkɒrɪdɔː(r)/",
                "pos": "noun",
                "vi": "hành lang dài",
                "imageUrl": "",
                "img": "",
                "desc": "In the big hotel, a long carpeted ______ connects all the bedrooms on the third floor.",
                "hintNuance": "A long narrow indoor passage with doors opening into rooms on the sides.",
                "examples": [
                        "Walk down the corridor to find Room 204.",
                        "The corridor is bright and decorated with paintings.",
                        "Don't run noisily along the hotel corridor late at night."
                ],
                "note": "2 chữ 'r' đầu ('corridor')."
        },
        {
                "id": "adv_24",
                "format": "cloze",
                "word": "chandelier",
                "ipa": "/ˌʃændəˈlɪə(r)/",
                "pos": "noun",
                "vi": "đèn chùm",
                "imageUrl": "",
                "img": "",
                "desc": "A sparkling crystal ______ hangs from the high ceiling in the grand dining room.",
                "hintNuance": "A large decorative hanging light with many bulbs or crystals.",
                "examples": [
                        "There is a crystal chandelier above the dining table.",
                        "The chandelier lights up the whole hall.",
                        "When we turned on the glass chandelier, the dining room sparkled like a palace."
                ],
                "note": "Phát âm âm đầu 'ch' như 'sh' (/ˌʃændəˈlɪə(r)/)."
        }
],
      stage2: [

        {
                "id": "v2_1",
                "imageUrl": "https://media.istockphoto.com/id/1201056222/photo/cat-on-armchair.jpg?s=612x612&w=0&k=20&c=Td3e7QEH5qKaNqEQSKL7hgmVLQFcr27Da1a6C-6Xhoc=",
                "img": "",
                "targetHint": "Kiểm tra từ vựng giới từ chỉ vị trí khớp với ảnh",
                "wrong": "The grey cat is under the chair.",
                "bugHighlight": "under",
                "correct": "The grey cat is on the chair.",
                "altCorrect": [],
                "bugType": "Lỗi từ vựng (Giới từ vị trí)",
                "grammarKey": "preposition",
                "explain": "Trong ảnh thật, chú mèo xám đang ngồi Ở TRÊN ghế nên dùng 'on', không phải 'under'.",
                "customExample": "The grey cat is <strong>on</strong> the chair. (Chú mèo xám ngồi trên ghế.)"
        },
        {
                "id": "v2_2",
                "imageUrl": "https://images.pexels.com/photos/38347544/pexels-photo-38347544/free-photo-of-happy-dog-sitting-on-rustic-wooden-porch.jpeg?cs=tinysrgb&dpr=1&w=500",
                "img": "",
                "targetHint": "Kiểm tra từ vựng giới từ chỉ vị trí khớp với ảnh",
                "wrong": "The happy dog is behind the front door of the house.",
                "bugHighlight": "behind",
                "correct": "The happy dog is in front of the front door of the house.",
                "altCorrect": [],
                "bugType": "Lỗi từ vựng (Giới từ vị trí)",
                "grammarKey": "preposition",
                "explain": "Trong ảnh thật, chú chó đang ngồi Ở PHÍA TRƯỚC cửa nhà nên dùng 'in front of'.",
                "customExample": "The happy dog is <strong>in front of</strong> the front door of the house."
        },
        {
                "id": "v2_3",
                "imageUrl": "https://st.hzcdn.com/simgs/dc22287b0a6e3a02_9-3252/_.jpg",
                "img": "",
                "targetHint": "Kiểm tra từ vựng giới từ chỉ vị trí khớp với ảnh",
                "wrong": "The fireplace is under the two white chairs.",
                "bugHighlight": "under",
                "correct": "The fireplace is between the two white chairs.",
                "altCorrect": [],
                "bugType": "Lỗi từ vựng (Giới từ vị trí)",
                "grammarKey": "preposition",
                "explain": "Trong ảnh thật, lò sưởi nằm Ở GIỮA hai chiếc ghế trắng nên dùng 'between'.",
                "customExample": "The fireplace is <strong>between</strong> the two white chairs."
        },
        {
                "id": "v2_4",
                "imageUrl": "https://media.istockphoto.com/id/2147678275/photo/cute-cat-in-the-living-room.jpg?s=612x612&w=0&k=20&c=LWPgDMTKCBKeZFd6HptYwp4Ii4oFCa4RraRGJHcf4DA=",
                "img": "",
                "targetHint": "Kiểm tra từ vựng giới từ chỉ vị trí khớp với ảnh",
                "wrong": "The cat is on the table.",
                "bugHighlight": "on",
                "correct": "The cat is under the table.",
                "altCorrect": [],
                "bugType": "Lỗi từ vựng (Giới từ vị trí)",
                "grammarKey": "preposition",
                "explain": "Trong ảnh thật, chú mèo đang ngồi Ở DƯỚI gầm bàn nên dùng 'under', không phải 'on'.",
                "customExample": "The cat is <strong>under</strong> the table. (Chú mèo ngồi dưới gầm bàn.)"
        },
        {
                "id": "v2_5",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/3behind.jpeg",
                "img": "",
                "targetHint": "Kiểm tra từ vựng giới từ chỉ vị trí khớp với ảnh",
                "wrong": "The mouse is in front of the box.",
                "bugHighlight": "in front of",
                "correct": "The mouse is behind the box.",
                "altCorrect": [],
                "bugType": "Lỗi từ vựng (Giới từ vị trí)",
                "grammarKey": "preposition",
                "explain": "Trong ảnh, chú chuột đứng Ở PHÍA SAU chiếc hộp nên dùng 'behind', không phải 'in front of'.",
                "customExample": "The mouse is <strong>behind</strong> the box. (Chú chuột đứng phía sau chiếc hộp.)"
        },
        {
                "id": "v2_6",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/295183457-350343233962738-5416501563078578716-n.jpg",
                "img": "dishwasher",
                "targetHint": "Phân biệt đúng từ vựng đồ gia dụng (máy rửa bát vs máy giặt)",
                "wrong": "We wash dirty dishes in the washing machine.",
                "bugHighlight": "washing machine",
                "correct": "We wash dirty dishes in the dishwasher.",
                "altCorrect": [],
                "bugType": "Lỗi dùng sai từ vựng",
                "grammarKey": "vocab_confusion",
                "explain": "Máy rửa bát đĩa là 'dishwasher' (còn 'washing machine' là máy giặt quần áo)."
        },
        {
                "id": "v2_7",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294974667-763570334770764-7573457640968067345-n.jpg",
                "img": "fridge",
                "targetHint": "Kiểm tra từ vựng đồ vật có đúng công dụng trong ảnh không",
                "wrong": "The milk and fruit are cold inside the wardrobe.",
                "bugHighlight": "wardrobe",
                "correct": "The milk and fruit are cold inside the fridge.",
                "altCorrect": [],
                "bugType": "Lỗi dùng sai từ vựng",
                "grammarKey": "vocab_confusion",
                "explain": "Đồ lạnh bảo quản trong tủ lạnh ('fridge'), không phải tủ quần áo ('wardrobe')."
        },
        {
                "id": "v2_8",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/13kitchen.jpg",
                "img": "kitchen",
                "targetHint": "Kiểm tra tên phòng có khớp với hoạt động nấu ăn và ảnh không",
                "wrong": "Mum is cooking dinner in the bathroom.",
                "bugHighlight": "bathroom",
                "correct": "Mum is cooking dinner in the kitchen.",
                "altCorrect": [],
                "bugType": "Lỗi dùng sai từ vựng",
                "grammarKey": "vocab_confusion",
                "explain": "Nấu ăn diễn ra ở phòng bếp ('kitchen'), không phải phòng tắm ('bathroom')."
        },
        {
                "id": "v2_9",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/51wardrobe.jpg",
                "img": "wardrobe",
                "targetHint": "Phân biệt tủ đựng quần áo và tủ bát đĩa",
                "wrong": "He hung his clean uniform in the cupboard.",
                "bugHighlight": "cupboard",
                "correct": "He hung his clean uniform in the wardrobe.",
                "altCorrect": [],
                "bugType": "Lỗi dùng sai từ vựng",
                "grammarKey": "vocab_confusion",
                "explain": "Treo quần áo trong tủ quần áo ('wardrobe'), còn 'cupboard' là tủ đựng bát đĩa trong bếp."
        },
        {
                "id": "v2_10",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/25sofa.jpg",
                "img": "sofa",
                "targetHint": "Kiểm tra từ vựng đồ nội thất phòng khách theo ảnh",
                "wrong": "Our family sits on the sink to watch TV.",
                "bugHighlight": "sink",
                "correct": "Our family sits on the sofa to watch TV.",
                "altCorrect": [],
                "bugType": "Lỗi dùng sai từ vựng",
                "grammarKey": "vocab_confusion",
                "explain": "Cả nhà ngồi xem TV trên ghế sô pha ('sofa'), không phải bồn rửa ('sink')."
        },
        {
                "id": "v2_11",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/12bedroom.jpg",
                "img": "bedroom",
                "targetHint": "Soát kỹ lỗi chính tả tên phòng trong câu",
                "wrong": "His bedbroom is next to the living room.",
                "bugHighlight": "bedbroom",
                "correct": "His bedroom is next to the living room.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Phòng ngủ viết đúng là 'bedroom' (không thừa chữ 'b')."
        },
        {
                "id": "v2_12",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294974667-763570334770764-7573457640968067345-n.jpg",
                "img": "fridge",
                "targetHint": "Soát kỹ chính tả từ chỉ tủ lạnh",
                "wrong": "There is a big frizge in our kitchen.",
                "bugHighlight": "frizge",
                "correct": "There is a big fridge in our kitchen.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Tủ lạnh viết đúng là 'fridge' (chữ 'd' trước 'ge', không viết 'frizge')."
        },
        {
                "id": "v2_13",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/55bookshelf.jpg",
                "img": "",
                "targetHint": "Soát kỹ chính tả từ chỉ giá sách",
                "wrong": "There are many picture books on the bookshel.",
                "bugHighlight": "bookshel",
                "correct": "There are many picture books on the bookshelf.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Giá sách viết đủ là 'bookshelf' (có chữ 'f' ở cuối)."
        },
        {
                "id": "v2_14",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294796365-280020671005243-1410679913039728799-n.jpg",
                "img": "chest_of_drawers",
                "targetHint": "Soát kỹ chính tả cụm từ 'tủ ngăn kéo'",
                "wrong": "I keep my socks in the chest of drawer.",
                "bugHighlight": "chest of drawer",
                "correct": "I keep my socks in the chest of drawers.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Tủ ngăn kéo luôn viết đủ có 's' ở cuối: 'chest of drawers'."
        },
        {
                "id": "v2_15",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/44window_1.jpg",
                "img": "",
                "targetHint": "Soát kỹ chính tả từ chỉ cửa sổ",
                "wrong": "There is a big windown in this room.",
                "bugHighlight": "windown",
                "correct": "There is a big window in this room.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Cửa sổ viết đúng là 'window' (kết thúc bằng 'w', không có chữ 'n' thừa)."
        },
        {
                "id": "v2_16",
                "imageUrl": "",
                "img": "messy",
                "targetHint": "Soát kỹ chính tả tính từ miêu tả căn phòng bừa bộn",
                "wrong": "Lan's room is very mesy.",
                "bugHighlight": "mesy",
                "correct": "Lan's room is very messy.",
                "altCorrect": [],
                "bugType": "Lỗi chính tả (Spelling)",
                "grammarKey": "spelling",
                "explain": "Tính từ 'messy' (bừa bộn) có hai chữ 's'."
        }

],

      stage3: [

        {
                "id": "p1",
                "word": "bedroom",
                "ipa": "/ˈbedruːm/",
                "pos": "noun",
                "vi": "phòng ngủ",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/12bedroom.jpg",
                "img": "bedroom",
                "desc": "The room in a house where you sleep at night.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'bedroom' về phòng ngủ của em.",
                "starters": [],
                "examples": [],
                "note": "Viết liền 1 từ ('bedroom')."
        },
        {
                "id": "p2",
                "word": "fridge",
                "ipa": "/frɪdʒ/",
                "pos": "noun",
                "vi": "tủ lạnh",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/294974667-763570334770764-7573457640968067345-n.jpg",
                "img": "fridge",
                "desc": "A cold kitchen machine that keeps food fresh.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'fridge' về nhà bếp của em.",
                "starters": [],
                "examples": [],
                "note": "Nhớ chữ 'd' trong 'fridge'."
        },
        {
                "id": "p3",
                "word": "sofa",
                "ipa": "/ˈsəʊfə/",
                "pos": "noun",
                "vi": "ghế sô pha",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/25sofa.jpg",
                "img": "sofa",
                "desc": "A long, soft seat in the living room.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'sofa'.",
                "starters": [],
                "examples": [],
                "note": "Khác với 'armchair' (ghế bành 1 người)."
        },
        {
                "id": "p4",
                "word": "living room",
                "ipa": "/ˈlɪvɪŋ ruːm/",
                "pos": "noun",
                "vi": "phòng khách",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/11living-room.jpg",
                "img": "living_room",
                "desc": "The main room where the family relaxes.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'living room'.",
                "starters": [],
                "examples": [],
                "note": "Viết tách 2 từ ('living room')."
        },
        {
                "id": "p5",
                "word": "kitchen",
                "ipa": "/ˈkɪtʃɪn/",
                "pos": "noun",
                "vi": "nhà bếp",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/13kitchen.jpg",
                "img": "kitchen",
                "desc": "The room where your family cooks meals.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'kitchen'.",
                "starters": [],
                "examples": [],
                "note": "Không nhầm chính tả với 'chicken'."
        },
        {
                "id": "p6",
                "word": "wardrobe",
                "ipa": "/ˈwɔːdrəʊb/",
                "pos": "noun",
                "vi": "tủ đựng quần áo",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/51wardrobe.jpg",
                "img": "wardrobe",
                "desc": "A tall bedroom closet for hanging clothes.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'wardrobe'.",
                "starters": [],
                "examples": [],
                "note": "Khác 'cupboard' (tủ bát đĩa)."
        },
        {
                "id": "p7",
                "word": "dishwasher",
                "ipa": "/ˈdɪʃwɒʃə(r)/",
                "pos": "noun",
                "vi": "máy rửa bát",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/295183457-350343233962738-5416501563078578716-n.jpg",
                "img": "dishwasher",
                "desc": "A kitchen machine that washes dirty plates and bowls.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'dishwasher'.",
                "starters": [],
                "examples": [],
                "note": "Khác 'washing machine' (máy giặt)."
        },
        {
                "id": "p8",
                "word": "bookshelf",
                "ipa": "/ˈbʊkʃelf/",
                "pos": "noun",
                "vi": "giá sách",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/55bookshelf.jpg",
                "img": "",
                "desc": "A shelf for holding books.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'bookshelf'.",
                "starters": [],
                "examples": [],
                "note": "Số nhiều: 'bookshelves'."
        },
        {
                "id": "p9",
                "word": "behind",
                "ipa": "/bɪˈhaɪnd/",
                "pos": "preposition",
                "vi": "ở phía sau",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/3behind.jpeg",
                "img": "",
                "desc": "At the back of someone or something.",
                "targetStructure": "Nhìn ảnh và tự đặt 1 câu tiếng Anh có dùng giới từ 'behind'.",
                "starters": [],
                "examples": [],
                "note": "Trái nghĩa với 'in front of'."
        },
        {
                "id": "p10",
                "word": "on",
                "ipa": "/ɒn/",
                "pos": "preposition",
                "vi": "ở trên",
                "imageUrl": "https://media.istockphoto.com/id/1201056222/photo/cat-on-armchair.jpg?s=612x612&w=0&k=20&c=Td3e7QEH5qKaNqEQSKL7hgmVLQFcr27Da1a6C-6Xhoc=",
                "img": "",
                "desc": "Resting on the top surface of something.",
                "targetStructure": "Nhìn ảnh và tự đặt 1 câu tiếng Anh có dùng giới từ 'on'.",
                "starters": [],
                "examples": [],
                "note": "Dùng cho bề mặt (on the chair, on the table)."
        },
        {
                "id": "p11",
                "word": "between",
                "ipa": "/bɪˈtwiːn/",
                "pos": "preposition",
                "vi": "ở giữa",
                "imageUrl": "https://st.hzcdn.com/simgs/dc22287b0a6e3a02_9-3252/_.jpg",
                "img": "",
                "desc": "In the middle of two things.",
                "targetStructure": "Nhìn ảnh và tự đặt 1 câu tiếng Anh có dùng giới từ 'between'.",
                "starters": [],
                "examples": [],
                "note": "Dùng cho 2 vật ('between A and B')."
        },
        {
                "id": "p12",
                "word": "under",
                "ipa": "/ˈʌndə(r)/",
                "pos": "preposition",
                "vi": "ở bên dưới",
                "imageUrl": "https://media.istockphoto.com/id/2147678275/photo/cute-cat-in-the-living-room.jpg?s=612x612&w=0&k=20&c=LWPgDMTKCBKeZFd6HptYwp4Ii4oFCa4RraRGJHcf4DA=",
                "img": "",
                "desc": "Directly below something.",
                "targetStructure": "Nhìn ảnh và tự đặt 1 câu tiếng Anh có dùng giới từ 'under'.",
                "starters": [],
                "examples": [],
                "note": "Trái nghĩa với 'on'."
        },
        {
                "id": "p13",
                "word": "in front of",
                "ipa": "/ɪn frʌnt əv/",
                "pos": "preposition",
                "vi": "ở phía trước",
                "imageUrl": "https://images.pexels.com/photos/38347544/pexels-photo-38347544/free-photo-of-happy-dog-sitting-on-rustic-wooden-porch.jpeg?cs=tinysrgb&dpr=1&w=500",
                "img": "",
                "desc": "Directly ahead of something.",
                "targetStructure": "Nhìn ảnh và tự đặt 1 câu tiếng Anh có dùng giới từ 'in front of'.",
                "starters": [],
                "examples": [],
                "note": "Đủ 3 từ 'in front of'."
        },
        {
                "id": "p14",
                "word": "furniture",
                "ipa": "/ˈfɜːnɪtʃə(r)/",
                "pos": "noun (uncountable)",
                "vi": "đồ nội thất",
                "imageUrl": "https://img.loigiaihay.com/picture/2022/0722/61furniture.jpg",
                "img": "furniture",
                "desc": "Tables, chairs, sofas, beds, and cabinets in a home.",
                "targetStructure": "Tự đặt 1 câu tiếng Anh có dùng từ 'furniture' (nhớ không thêm 's').",
                "starters": [],
                "examples": [],
                "note": "Danh từ không đếm được — không thêm 's'."
        }

]
    };

    const GRAMMAR_THEORY = {
      preposition: {
        title: "Mẹo nhớ Giới từ chỉ vị trí (Prepositions of Place)",
        theory: "<code>on</code> (ở trên) • <code>under</code> (ở dưới) • <code>behind</code> (phía sau) • <code>in front of</code> (phía trước) • <code>between</code> (ở giữa 2 vật) • <code>in the middle of</code> (chính giữa phòng).",
        examples: ["The dog is <strong>on</strong> the chair.", "The cat is <strong>between</strong> the lamp and the chair."]
      },
      vocab_confusion: {
        title: "Phân biệt cặp từ vựng dễ nhầm (Unit 2)",
        theory: "• <strong>dishwasher</strong> (máy rửa bát) ≠ <strong>washing machine</strong> (máy giặt)<br>• <strong>wardrobe</strong> (tủ quần áo) ≠ <strong>cupboard</strong> (tủ bát đĩa)<br>• <strong>kitchen</strong> (nhà bếp) ≠ <strong>bathroom</strong> (phòng tắm)",
        examples: ["We wash dirty dishes in the <strong>dishwasher</strong>.", "He hung his uniform in the <strong>wardrobe</strong>."]
      },
      spelling: {
        title: "Mẹo kiểm tra chính tả (Spelling Check)",
        theory: "Đọc chậm từng âm tiết và chú ý các chữ dễ rơi/nhầm: <strong>fridge</strong> (có chữ <em>d</em>), <strong>messy</strong> (2 chữ <em>s</em>), <strong>chest of drawers</strong> (có <em>s</em> cuối), <strong>bedroom</strong>, <strong>window</strong>, <strong>bookshelf</strong>.",
        examples: ["There is a big <strong>fridge</strong> in our kitchen.", "Lan's room is very <strong>messy</strong>."]
      }
    };

    // =========================================================================
    // 4. LO-FI BGM & SPEECH (LOCKED UNTIL CORRECT ANSWER!)
    // =========================================================================
    let audioCtx = null;
    const LOFI_ENGINE = {
      isPlaying: false, isDucked: false, timerId: null, masterGain: null, step: 0,
      // Cheerful, warm tropical-island C-major pentatonic marimba/kalimba progression (upbeat for Grade 6, super gentle & non-distracting!)
      chords: [
        [261.63, 329.63, 392.00], // C major
        [220.00, 261.63, 329.63], // A minor
        [174.61, 220.00, 261.63], // F major
        [196.00, 246.94, 293.66]  // G major
      ],
      kalimba: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 440.00, 523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25],
      ensureCtx() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        if (!this.masterGain) { this.masterGain = audioCtx.createGain(); this.masterGain.gain.value = 0.055; this.masterGain.connect(audioCtx.destination); }
      },
      playPluck(freq, offset, dur, vol = 0.16, type = "sine") {
        if (!audioCtx || !this.masterGain) return;
        const now = audioCtx.currentTime + offset;
        const osc = audioCtx.createOscillator(), filter = audioCtx.createBiquadFilter(), g = audioCtx.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq, now);
        filter.type = "lowpass"; filter.frequency.setValueAtTime(1600, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0006, now + dur);
        osc.connect(filter); filter.connect(g); g.connect(this.masterGain);
        osc.start(now); osc.stop(now + dur + 0.04);
      },
      tick() {
        if (!this.isPlaying || !state.bgmEnabled || this.isDucked) return;
        const chord = this.chords[Math.floor(this.step / 4) % this.chords.length];
        if (this.step % 4 === 0) {
          chord.forEach((f, i) => this.playPluck(f, i * 0.04, 1.8, 0.12, "triangle"));
        }
        // Light kalimba melody on alternating beats so it feels bouncy yet leaves breathing room
        if (this.step % 2 === 0 || this.step % 4 === 3) {
          this.playPluck(this.kalimba[this.step % this.kalimba.length], 0.05, 0.55, 0.11, "sine");
        }
        this.step++;
      },
      start() { try { this.ensureCtx(); if (this.isPlaying) return; this.isPlaying = true; this.isDucked = false; this.masterGain.gain.setTargetAtTime(0.055, audioCtx.currentTime, 0.15); this.tick(); clearInterval(this.timerId); this.timerId = setInterval(() => this.tick(), 620); } catch (e) {} },
      stop() { this.isPlaying = false; clearInterval(this.timerId); this.timerId = null; if (audioCtx && this.masterGain) this.masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08); },
      duck(d) { this.isDucked = d; if (!audioCtx || !this.masterGain || !state.bgmEnabled) return; this.masterGain.gain.setTargetAtTime(d ? 0.0001 : 0.055, audioCtx.currentTime, d ? 0.04 : 0.22); }
    };

    function playTone(type) {
      if (!state.soundEnabled) return;
      try {
        LOFI_ENGINE.ensureCtx();
        const now = audioCtx.currentTime;
        const bell = (freq, startOffset, dur, peak = 0.11, wave = "sine") => {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = wave; osc.frequency.setValueAtTime(freq, now + startOffset);
          g.gain.setValueAtTime(0.0001, now + startOffset);
          g.gain.linearRampToValueAtTime(peak, now + startOffset + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + dur);
          osc.connect(g); g.connect(audioCtx.destination);
          osc.start(now + startOffset); osc.stop(now + startOffset + dur + 0.03);
        };
        if (type === "success") {
          // Bright cheerful 4-note xylophone sparkle (C5 -> E5 -> G5 -> C6)
          bell(523.25, 0.00, 0.18, 0.12, "triangle");
          bell(659.25, 0.07, 0.18, 0.12, "triangle");
          bell(783.99, 0.14, 0.22, 0.12, "sine");
          bell(1046.50, 0.21, 0.32, 0.10, "sine");
        } else if (type === "hint") {
          // Friendly curious marimba ping
          bell(587.33, 0.00, 0.14, 0.09, "sine");
          bell(783.99, 0.08, 0.18, 0.09, "sine");
        } else if (type === "oops" || type === "locked") {
          // Soft cartoon woodblock boop (encouraging, never harsh)
          bell(330.00, 0.00, 0.12, 0.08, "triangle");
          bell(261.63, 0.09, 0.18, 0.08, "triangle");
        } else {
          // Crisp playful bubble pop
          bell(740.00, 0.00, 0.06, 0.055, "sine");
        }
      } catch (e) {}
    }

    function speakEnglish(text, rate = 0.95) {
      if (!("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        LOFI_ENGINE.duck(true);
        const ttsOverrides = { "live": "liv" };
        const spokenText = ttsOverrides[String(text || "").trim().toLowerCase()] || text;
        const u = new SpeechSynthesisUtterance(spokenText);
        u.lang = "en-US"; u.rate = rate; u.pitch = 1.05;
        const voices = window.speechSynthesis.getVoices();
        const pref = voices.find(v => /en-(US|GB)/i.test(v.lang) && /Google|Samantha|Natural/i.test(v.name)) || voices.find(v => /^en/i.test(v.lang));
        if (pref) u.voice = pref;
        u.onend = () => LOFI_ENGINE.duck(false);
        u.onerror = () => LOFI_ENGINE.duck(false);
        window.speechSynthesis.speak(u);
      } catch (e) { LOFI_ENGINE.duck(false); }
    }

    function toggleBGM(force) {
      state.bgmEnabled = typeof force === "boolean" ? force : !state.bgmEnabled;
      if (state.bgmEnabled) { LOFI_ENGINE.start(); showToast("🎵 Đã bật nhạc nền Lo-fi"); }
      else { LOFI_ENGINE.stop(); showToast("🔇 Đã tắt nhạc nền Lo-fi"); }
      saveState(); renderHUD();
    }

    // =========================================================================
    // 5. PER-STAGE PERSISTENT SESSION STATE + FIRESTORE SYNC
    // =========================================================================
    const STORAGE_KEY = "bipbo_island_v8_sessions";
    const DEFAULT_PROMPT = `You are Teacher BipBo, a supportive Grade 6 English teacher robot for Unit 2: My House (Global Success 6).
STRICT RULES:
1. SCOPE & CONTEXT LOCK: Stay strictly on the CURRENT Unit 2 target word/question. Never confirm an off-topic answer or another Unit 2 word as correct—gently guide the student back to the current target word.
2. LEVEL: Match Basic (core Grade 6 textbook vocabulary, short clear sentences) or Advanced (extended My House vocabulary, richer natural English).
3. GRAMMAR & PLURALS: Detect missing plural '-s/-es' (e.g., 'two bathroom' -> 'two bathrooms'), uncountable nouns ('furniture', 'water'), prepositions of place, and semantic errors ('leave' vs 'live').
4. IF STUDENT THINKS SENTENCE IS ALREADY CORRECT: Gently explain WHY the sentence still has an error and invite them to spot it without giving away the full answer immediately.
5. TUTOR MODE: In TUTOR_MODE, answer freely and never grade as wrong spelling or output [PASS].`;

    const state = {
      view: "map",
      studentId: "stu_" + Math.random().toString(36).slice(2, 10),
      studentName: "Bạn nhỏ",
      cefrLevel: "Basic",
      levelChosen: false,
      shuffleEnabled: true,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      activeStage: 0,
      bgmEnabled: false,
      soundEnabled: true,
      progress: { s1: false, s2: false, s3: false },
      reviewedWords: {},
      lastRoundIds: { s1: [], s2: [], s3: [] },
      stageSessions: {}, // Preserves { deck, qIdx, hintStep, idkCount, mustRetype, awaitingNext, tutorMode, hadTypoOnQ, stageDone, reviewQueue, chatHistory, apiHistory } per stage!
      chatbotConfig: {
        endpoint: "https://bipbo-gemini-api.vercel.app/api/chat",
        model: "gemini-3.5-flash-lite",
        systemPrompt: DEFAULT_PROMPT
      },
      firebaseConfig: { projectId: "", apiKey: "" }
    };

    function getSession(stageNum = state.activeStage) {
      return state.stageSessions[stageNum] || null;
    }

    window.FIRESTORE_SYNC = {
      async syncProgress(reason = "update") {
        const badge = document.getElementById("firestore-badge");
        const { projectId, apiKey } = state.firebaseConfig || {};
        if (!projectId || !apiKey) { if (badge) badge.textContent = "💾 Local Sync"; return; }
        try {
          if (badge) badge.textContent = "☁️ Saving...";
          const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/students/${encodeURIComponent(state.studentId)}?key=${encodeURIComponent(apiKey)}`;
          const res = await fetch(url, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fields: {
                studentName: { stringValue: state.studentName },
                cefrLevel: { stringValue: state.cefrLevel },
                xp: { integerValue: String(state.xp) },
                streak: { integerValue: String(state.streak) },
                bestStreak: { integerValue: String(state.bestStreak) },
                lastEvent: { stringValue: reason },
                updatedAt: { timestampValue: new Date().toISOString() }
              }
            })
          });
          if (badge) badge.textContent = res.ok ? "☁️ Firestore OK" : "💾 Local Sync";
        } catch (e) { if (badge) badge.textContent = "💾 Local Sync"; }
      }
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const p = JSON.parse(raw);
        Object.assign(state, {
          studentId: p.studentId || state.studentId,
          studentName: p.studentName || state.studentName,
          cefrLevel: (p.cefrLevel === "B1-B1+" || p.cefrLevel === "Advanced") ? "Advanced" : "Basic",
          levelChosen: !!p.levelChosen,
          shuffleEnabled: p.shuffleEnabled !== undefined ? p.shuffleEnabled : true,
          xp: p.xp || 0,
          streak: p.streak || 0,
          bestStreak: p.bestStreak || 0,
          soundEnabled: p.soundEnabled !== undefined ? p.soundEnabled : true,
          progress: { ...state.progress, ...(p.progress || {}) },
          lastRoundIds: { ...state.lastRoundIds, ...(p.lastRoundIds || {}) },
          stageSessions: p.stageSessions || {},
          chatbotConfig: { ...state.chatbotConfig, ...(p.chatbotConfig || {}) },
          firebaseConfig: { ...state.firebaseConfig, ...(p.firebaseConfig || {}) }
        });
      } catch (e) {}
    }

    function saveState(syncReason = null) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          studentId: state.studentId, studentName: state.studentName, cefrLevel: state.cefrLevel,
          levelChosen: state.levelChosen, shuffleEnabled: state.shuffleEnabled,
          xp: state.xp, streak: state.streak, bestStreak: state.bestStreak, soundEnabled: state.soundEnabled,
          progress: state.progress, lastRoundIds: state.lastRoundIds, stageSessions: state.stageSessions,
          chatbotConfig: state.chatbotConfig, firebaseConfig: state.firebaseConfig
        }));
      } catch (e) {}
      if (syncReason) window.FIRESTORE_SYNC.syncProgress(syncReason);
    }

    function awardXP(amount, reason = "") {
      state.xp += amount; renderHUD();
      const pop = document.getElementById("xp-pop-badge");
      if (pop) {
        pop.textContent = `+${amount} ⭐`;
        pop.classList.remove("hidden", "xp-float"); void pop.offsetWidth; pop.classList.add("xp-float");
        setTimeout(() => pop.classList.add("hidden"), 1100);
      }
      saveState(reason || `xp_${amount}`);
    }

    function incrementStreak() {
      state.streak++;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      renderHUD();
      const pill = document.getElementById("streak-pill-unit");
      if (pill) { pill.style.transform = "scale(1.2)"; setTimeout(() => (pill.style.transform = "scale(1)"), 220); }
      if ([3, 5, 8, 10].includes(state.streak) && typeof confetti === "function") {
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.35 } });
        showToast(`🔥 Chuỗi đúng ${state.streak} câu liên tiếp! Quá đỉnh!`);
      }
    }

    function showToast(msg) {
      const el = document.getElementById("toast");
      document.getElementById("toast-text").textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
    }

    // =========================================================================
    // 6. HELPERS: MASKED EXAMPLES, EXACT SPELLING, HINT FRAMES, WORD CARDS
    // =========================================================================
    function escapeHTML(str) { return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
    function normalizeText(str) { return String(str || "").toLowerCase().replace(/[-]/g, " ").replace(/[.,!?;:'"()]/g, "").replace(/\s+/g, " ").trim(); }

    function isExactWordMatch(userInput, targetWord, promptText) {
      const g = normalizeText(userInput), t = normalizeText(targetWord);
      if (!g || !t) return false;
      // 1) Exact target word (or compound spacing variant like townhouse/town house, schoolbag/school bag)
      if (g === t || g.replace(/\s+/g, "") === t.replace(/\s+/g, "")) return true;
      // 2) Optional single article + exact target word only
      if (g === `a ${t}` || g === `an ${t}` || g === `the ${t}`) return true;
      // 3) Exact full fill-in-the-blank sentence with zero extra/junk words
      if (promptText && promptText.includes("______")) {
        const filled = normalizeText(promptText.replace(/______/g, targetWord));
        if (g === filled) return true;
      }
      return false;
    }

    function containsExtraJunkAroundWord(userInput, targetWord) {
      const g = normalizeText(userInput), t = normalizeText(targetWord);
      if (!g || !t || g === t) return false;
      const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(^|\\s)${escaped}(\\s|$)`, "i").test(g);
    }

    function levenshtein(a, b) {
      const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
      for (let i = 0; i <= m; i++) dp[i][0] = i;
      for (let j = 0; j <= n; j++) dp[0][j] = j;
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      return dp[m][n];
    }

    function shuffleArray(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    }

    // Mask target word inside example sentences with ___ so students infer from context!
    function maskWordInExample(sentence, word) {
      const esc = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return sentence.replace(new RegExp(`\\b${esc}s?\\b`, "ig"), "______");
    }

    function buildHintFrameHTML(phrase, step) {
      return phrase.split(" ").map(w => w.split("").map((ch, idx) => {
        if (ch === "-") return `<span class="mx-0.5 font-black">-</span>`;
        const show = step === 2 ? (idx === 0) : (idx === 0 || idx === w.length - 1 || (idx % 2 === 0 && idx < w.length - 1));
        return `<span class="letter-box">${show ? escapeHTML(ch) : "_"}</span>`;
      }).join("")).join(`<span class="letter-space"></span>`);
    }

    function drawFreshDeck(stageNum) {
      const key = `s${stageNum}`;
      const pool = stageNum === 1 ? (state.cefrLevel === "Advanced" ? UNIT2_POOL.stage1Advanced : UNIT2_POOL.stage1) : stageNum === 2 ? UNIT2_POOL.stage2 : UNIT2_POOL.stage3;
      if (!state.shuffleEnabled) return pool.slice(0, QUESTIONS_PER_STAGE);
      const prevIds = new Set(state.lastRoundIds[key] || []);
      const unseen = shuffleArray(pool.filter(x => !prevIds.has(x.id)));
      const seen = shuffleArray(pool.filter(x => prevIds.has(x.id)));
      const deck = shuffleArray([...unseen, ...seen].slice(0, QUESTIONS_PER_STAGE));
      state.lastRoundIds[key] = deck.map(x => x.id);
      return deck;
    }

    // Restored Word Card — Audio ONLY unlocked HERE after answering correctly or retyping!
    function buildVocabCardHTML(stage, item) {
      if (stage === 2) {
        const theory = item.grammarKey ? GRAMMAR_THEORY[item.grammarKey] : null;
        const matchedExamples = item.customExample ? [item.customExample, ...(theory ? theory.examples.slice(0, 1) : [])] : (theory ? theory.examples : []);
        return `
          <div class="mt-2.5 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 border-2 border-emerald-500 space-y-2 text-left">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="font-cartoon text-base font-bold text-emerald-950">✅ ${escapeHTML(item.correct)}</span>
              <div class="flex items-center gap-1.5">
                <button type="button" data-speak-text="${escapeHTML(item.correct)}" data-speak-rate="0.95" class="px-2.5 py-1 rounded-full bg-emerald-300 hover:bg-emerald-400 border border-slate-800 text-[11px] font-extrabold text-slate-900">🔊 Nghe</button>
                <button type="button" data-speak-text="${escapeHTML(item.correct)}" data-speak-rate="0.55" class="px-2.5 py-1 rounded-full bg-sky-200 hover:bg-sky-300 border border-slate-800 text-[11px] font-extrabold text-slate-900">🐢 Nghe chậm (0.55x)</button>
              </div>
            </div>
            <div class="text-xs sm:text-sm font-bold text-slate-800"><span class="text-rose-600 font-extrabold">🔍 Giải thích (${escapeHTML(item.bugType)}):</span> ${escapeHTML(item.explain)}</div>
            ${theory ? `
              <div class="p-2.5 rounded-xl bg-white/90 border border-amber-300 space-y-1">
                <div class="text-xs font-black text-purple-800">📚 ${theory.title}</div>
                <div class="text-xs font-bold text-slate-700 leading-relaxed">${theory.theory}</div>
                <div class="text-xs font-bold text-slate-600">${matchedExamples.map(ex => `<div>• ${ex}</div>`).join("")}</div>
              </div>
            ` : ""}
          </div>
        `;
      }

      const exList = item.examples || [];
      return `
        <div class="mt-2.5 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-sky-50 to-amber-50 border-2 border-emerald-500 space-y-2 text-left">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-baseline gap-2 flex-wrap">
              <span class="font-cartoon text-xl font-bold text-slate-900">${escapeHTML(item.word)}</span>
              <span class="px-2 py-0.5 rounded-full bg-purple-100 border border-purple-300 text-[11px] font-extrabold text-purple-800">${escapeHTML(item.pos || "noun")}</span>
              <span class="text-xs font-bold text-slate-600">${escapeHTML(item.ipa)}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-speak-text="${escapeHTML(item.word)}" data-speak-rate="0.95" class="px-2.5 py-1 rounded-full bg-emerald-300 hover:bg-emerald-400 border border-slate-800 text-[11px] font-extrabold text-slate-900">🔊 Nghe</button>
              <button type="button" data-speak-text="${escapeHTML(item.word)}" data-speak-rate="0.55" class="px-2.5 py-1 rounded-full bg-sky-200 hover:bg-sky-300 border border-slate-800 text-[11px] font-extrabold text-slate-900">🐢 Nghe chậm (0.55x)</button>
            </div>
          </div>
          ${hasVisualAsset(item) ? `<div class="w-40 aspect-[22/15] rounded-xl border border-slate-300 overflow-hidden bg-white">${renderVisualAsset(item)}</div>` : ""}
          <div class="text-xs sm:text-sm font-bold text-slate-800"><span class="text-sky-700 font-extrabold">📖 Definition:</span> ${escapeHTML(item.hintNuance || item.desc)}</div>
          <div class="text-xs sm:text-sm font-bold text-slate-800"><span class="text-rose-600 font-extrabold">🇻🇳 Nghĩa Tiếng Việt:</span> ${escapeHTML(item.vi)}</div>
          ${stage !== 3 ? `<div class="pt-1.5 border-t border-emerald-200 space-y-1">
            <div class="text-xs font-extrabold text-emerald-800">💬 3 Ví dụ (từ cơ bản đến mở rộng):</div>
            <ol class="list-decimal list-inside text-xs font-bold text-slate-700 space-y-1">
              ${exList.slice(0, 3).map(ex => `<li>${escapeHTML(ex)}</li>`).join("")}
            </ol>
          </div>` : ""}
          ${item.note ? `<div class="p-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-xs font-extrabold text-amber-950">⚠️ <strong>Lưu ý dễ nhầm (Note):</strong> ${escapeHTML(item.note)}</div>` : ""}
        </div>
      `;
    }

    // =========================================================================
    // 7. GEMINI AI PROXY CALLER + TUTOR MODE
    // =========================================================================
    async function callGeminiProxy(messagesPayload) {
      const ep = state.chatbotConfig.endpoint;
      if (!ep) return null;
      try {
        const res = await fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer vercel-proxy" },
          body: JSON.stringify({ model: state.chatbotConfig.model || "gemini-3.5-flash-lite", messages: messagesPayload })
        });
        if (!res.ok) return null;
        const data = await res.json();
        return data?.choices?.[0]?.message?.content || null;
      } catch (e) { return null; }
    }

    const LOCAL_MINI_DICT = {
      "in front of": { pos: "preposition", ipa: "/ɪn frʌnt əv/", vi: "ở phía trước", tip: "Dùng để chỉ vị trí nằm ngay phía trước một vật/nơi nào đó." },
      "next to": { pos: "preposition", ipa: "/nekst tuː/", vi: "ở bên cạnh, sát bên", tip: "Dùng khi hai vật đặt sát cạnh nhau." },
      "there is": { pos: "structure", ipa: "/ðeər ɪz/", vi: "có (dùng với 1 vật hoặc danh từ không đếm được)", tip: "Ví dụ: There is a small garden..." },
      "there are": { pos: "structure", ipa: "/ðeər ɑːr/", vi: "có (dùng với từ 2 vật trở lên)", tip: "Ví dụ: There are two chairs..." },
      "front door": { pos: "noun", ipa: "/frʌnt dɔːr/", vi: "cửa chính, cửa trước" },
      "living room": { pos: "noun", ipa: "/ˈlɪv.ɪŋ ruːm/", vi: "phòng khách" },
      "dining room": { pos: "noun", ipa: "/ˈdaɪ.nɪŋ ruːm/", vi: "phòng ăn" },
      "country house": { pos: "noun", ipa: "/ˈkʌn.tri haʊs/", vi: "nhà ở nông thôn" },
      "stilt house": { pos: "noun", ipa: "/stɪlt haʊs/", vi: "nhà sàn" },
      "ceiling fan": { pos: "noun", ipa: "/ˈsiː.lɪŋ fæn/", vi: "quạt trần" },
      "air conditioner": { pos: "noun", ipa: "/ˈeə kənˌdɪʃ.ən.ər/", vi: "máy điều hòa" },
      "chest of drawers": { pos: "noun", ipa: "/ˌtʃest əv ˈdrɔːz/", vi: "tủ ngăn kéo" },
      "department store": { pos: "noun", ipa: "/dɪˈpɑːt.mənt stɔːr/", vi: "cửa hàng bách hóa" },
      "school bag": { pos: "noun", ipa: "/ˈskuːl bæɡ/", vi: "cặp đi học" },
      "washing machine": { pos: "noun", ipa: "/ˈwɒʃ.ɪŋ məˌʃiːn/", vi: "máy giặt" },
      "vacuum cleaner": { pos: "noun", ipa: "/ˈvæk.juːm ˌkliː.nər/", vi: "máy hút bụi" },
      "garden": { pos: "noun", ipa: "/ˈɡɑː.dən/", vi: "khu vườn" },
      "small": { pos: "adjective", ipa: "/smɔːl/", vi: "nhỏ, bé" },
      "big": { pos: "adjective", ipa: "/bɪɡ/", vi: "to, lớn" },
      "large": { pos: "adjective", ipa: "/lɑːdʒ/", vi: "rộng, lớn" },
      "new": { pos: "adjective", ipa: "/njuː/", vi: "mới" },
      "old": { pos: "adjective", ipa: "/əʊld/", vi: "cũ, già" },
      "clean": { pos: "adjective/verb", ipa: "/kliːn/", vi: "sạch sẽ / lau dọn" },
      "tidy": { pos: "adjective", ipa: "/ˈtaɪ.di/", vi: "gọn gàng, ngăn nắp" },
      "messy": { pos: "adjective", ipa: "/ˈmes.i/", vi: "bừa bộn, lộn xộn" },
      "grey": { pos: "adjective", ipa: "/ɡreɪ/", vi: "màu xám" },
      "gray": { pos: "adjective", ipa: "/ɡreɪ/", vi: "màu xám" },
      "white": { pos: "adjective", ipa: "/waɪt/", vi: "màu trắng" },
      "happy": { pos: "adjective", ipa: "/ˈhæp.i/", vi: "vui vẻ, hạnh phúc" },
      "beautiful": { pos: "adjective", ipa: "/ˈbjuː.tɪ.fəl/", vi: "đẹp" },
      "modern": { pos: "adjective", ipa: "/ˈmɒd.ən/", vi: "hiện đại" },
      "comfortable": { pos: "adjective", ipa: "/ˈkʌm.fə.tə.bəl/", vi: "thoải mái, êm ái" },
      "favorite": { pos: "adjective", ipa: "/ˈfeɪ.vər.ɪt/", vi: "yêu thích" },
      "favourite": { pos: "adjective", ipa: "/ˈfeɪ.vər.ɪt/", vi: "yêu thích" },
      "behind": { pos: "preposition", ipa: "/bɪˈhaɪnd/", vi: "ở phía sau" },
      "under": { pos: "preposition", ipa: "/ˈʌn.dər/", vi: "ở phía dưới" },
      "between": { pos: "preposition", ipa: "/bɪˈtwiːn/", vi: "ở giữa (2 vật)" },
      "on": { pos: "preposition", ipa: "/ɒn/", vi: "ở trên (tiếp xúc bề mặt)" },
      "in": { pos: "preposition", ipa: "/ɪn/", vi: "ở trong" },
      "near": { pos: "preposition", ipa: "/nɪər/", vi: "ở gần" },
      "above": { pos: "preposition", ipa: "/əˈbʌv/", vi: "ở phía trên (không chạm bề mặt)" },
      "beside": { pos: "preposition", ipa: "/bɪˈsaɪd/", vi: "ở bên cạnh" },
      "opposite": { pos: "preposition", ipa: "/ˈɒp.ə.zɪt/", vi: "đối diện" },
      "grandmother": { pos: "noun", ipa: "/ˈɡræn.mʌð.ər/", vi: "bà (nội/ngoại)" },
      "grandfather": { pos: "noun", ipa: "/ˈɡræn.fɑː.ðər/", vi: "ông (nội/ngoại)" },
      "mother": { pos: "noun", ipa: "/ˈmʌð.ər/", vi: "mẹ" },
      "father": { pos: "noun", ipa: "/ˈfɑː.ðər/", vi: "bố, cha" },
      "chair": { pos: "noun", ipa: "/tʃeər/", vi: "cái ghế tựa" },
      "table": { pos: "noun", ipa: "/ˈteɪ.bəl/", vi: "cái bàn" },
      "bed": { pos: "noun", ipa: "/bed/", vi: "cái giường" },
      "box": { pos: "noun", ipa: "/bɒks/", vi: "cái hộp" },
      "door": { pos: "noun", ipa: "/dɔːr/", vi: "cánh cửa" },
      "floor": { pos: "noun", ipa: "/flɔːr/", vi: "sàn nhà, tầng lầu" },
      "roof": { pos: "noun", ipa: "/ruːf/", vi: "mái nhà" },
      "stairs": { pos: "noun", ipa: "/steəz/", vi: "cầu thang" },
      "yard": { pos: "noun", ipa: "/jɑːd/", vi: "cái sân" },
      "clothes": { pos: "noun", ipa: "/kləʊðz/", vi: "quần áo" },
      "books": { pos: "noun", ipa: "/bʊks/", vi: "những quyển sách" },
      "book": { pos: "noun", ipa: "/bʊk/", vi: "quyển sách" },
      "food": { pos: "noun", ipa: "/fuːd/", vi: "đồ ăn, thức ăn" },
      "water": { pos: "noun", ipa: "/ˈwɔː.tər/", vi: "nước" },
      "dishes": { pos: "noun", ipa: "/ˈdɪʃ.ɪz/", vi: "bát đĩa" },
      "cat": { pos: "noun", ipa: "/kæt/", vi: "con mèo" },
      "dog": { pos: "noun", ipa: "/dɒɡ/", vi: "con chó" },
      "mouse": { pos: "noun", ipa: "/maʊs/", vi: "con chuột" },
      "sit": { pos: "verb", ipa: "/sɪt/", vi: "ngồi" },
      "sitting": { pos: "verb", ipa: "/ˈsɪt.ɪŋ/", vi: "đang ngồi" },
      "stand": { pos: "verb", ipa: "/stænd/", vi: "đứng" },
      "standing": { pos: "verb", ipa: "/ˈstæn.dɪŋ/", vi: "đang đứng" },
      "sleep": { pos: "verb", ipa: "/sliːp/", vi: "ngủ" },
      "cook": { pos: "verb", ipa: "/kʊk/", vi: "nấu ăn" },
      "wash": { pos: "verb", ipa: "/wɒʃ/", vi: "rửa, giặt" },
      "keep": { pos: "verb", ipa: "/kiːp/", vi: "giữ, cất giữ" },
      "hang": { pos: "verb", ipa: "/hæŋ/", vi: "treo" },
      "watch": { pos: "verb", ipa: "/wɒtʃ/", vi: "xem (TV)" },
      "study": { pos: "verb", ipa: "/ˈstʌd.i/", vi: "học bài" },
      "eat": { pos: "verb", ipa: "/iːt/", vi: "ăn" },
      "read": { pos: "verb", ipa: "/riːd/", vi: "đọc" }
    };

    function buildLocalVocabLookup() {
      const map = { ...LOCAL_MINI_DICT };
      [...(UNIT2_POOL.stage1 || []), ...(UNIT2_POOL.stage1Advanced || [])].forEach(w => {
        const k = (w.word || "").toLowerCase().trim();
        if (k) map[k] = { pos: w.pos || "noun", ipa: w.ipa || "", vi: w.vi || "", tip: w.note || "" };
      });
      return map;
    }

    function resolveLocalTutorAnswer(userText, item, sess) {
      const raw = (userText || "").trim();
      const qLow = raw.toLowerCase();
      const targetWord = (item.word || "").toLowerCase().trim();
      const canRevealTarget = Boolean(sess.awaitingNext || state.activeStage === 3);

      // 1) Student directly asks for the answer/spoiler before solving
      if (!canRevealTarget && /(đáp án|answer|từ cần điền|điền từ gì|điền gì|là từ gì|chữ gì)/i.test(qLow)) {
        return `🧑‍🏫 <strong>Gia sư BipBo:</strong> BipBo chưa bật mí ngay đáp án đâu nhé 😉 Em nhìn kỹ ảnh minh họa và bấm nút <strong>💡 Gợi ý</strong> từng bước để tự đoán ra từ cho nhớ lâu nha!`;
      }

      // 2) Match any English word/phrase mentioned in the student's question (longest match first!)
      const dict = buildLocalVocabLookup();
      const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
      const qClean = qLow.replace(/[?!.,'’"“”():;]/g, " ");
      const matched = [];
      for (const k of keys) {
        const escapedKey = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); const re = new RegExp(`(?:^|\\s)${escapedKey}(?:s|es)?(?:\\s|$)`, "i");
        if (re.test(qClean)) {
          if (!matched.some(m => m.includes(k))) matched.push(k);
        }
      }

      if (matched.length > 0) {
        const picked = matched[0];
        if (!canRevealTarget && state.activeStage === 1 && picked === targetWord) {
          return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Ồ, em vừa nhắc đúng từ mục tiêu rồi đó! 🎉 Em hãy tắt chế độ gia sư (hoặc gõ thẳng từ <strong>${escapeHTML(picked)}</strong> vào ô chat) để nộp bài nhé!`;
        }
        const entry = dict[picked];
        const speakBtn = entry.pos !== "structure"
          ? ` <button type="button" data-speak-text="${escapeHTML(picked)}" data-speak-rate="0.9" class="inline-flex items-center px-2 py-0.5 rounded-full bg-sky-100 hover:bg-sky-200 border border-slate-800 text-[11px] font-extrabold text-slate-900 ml-1">🔊 Nghe</button>`
          : "";
        return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Cụm từ <strong>"${escapeHTML(picked)}"</strong> ${entry.ipa ? `<span class="text-slate-500 font-bold">${escapeHTML(entry.ipa)}</span> ` : ""}(<em>${escapeHTML(entry.pos)}</em>)${speakBtn} có nghĩa là <strong>"${escapeHTML(entry.vi)}"</strong>.${entry.tip ? `<div class="mt-1 text-xs text-slate-600">📌 ${escapeHTML(entry.tip)}</div>` : ""}<div class="mt-1.5 text-xs text-purple-800">👉 Em ghép nghĩa này vào câu đang làm rồi thử trả lời nhé!</div>`;
      }

      // 3) Student asks about pronunciation or how to read
      if (/(phát âm|đọc thế nào|đọc sao|cách đọc|pronounce)/i.test(qLow)) {
        if (!canRevealTarget && state.activeStage === 1) {
          return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Loa phát âm của từ cần điền sẽ tự động mở ngay sau khi em điền đúng nhé! Nếu em muốn nghe cách đọc một từ khác trong câu, cứ gõ từ tiếng Anh đó cho BipBo (ví dụ: <em>"grandmother đọc sao"</em>).`;
        }
        const w = item.word || item.correct || "";
        return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Em bấm nút này để nghe phát âm chuẩn nhé: <button type="button" data-speak-text="${escapeHTML(w)}" data-speak-rate="0.9" class="px-2.5 py-0.5 rounded-full bg-sky-100 hover:bg-sky-200 border border-slate-800 text-xs font-extrabold">🔊 Nghe chuẩn</button> <button type="button" data-speak-text="${escapeHTML(w)}" data-speak-rate="0.55" class="px-2.5 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 border border-slate-800 text-xs font-extrabold">🐢 Nghe chậm</button>`;
      }

      // 4) Student asks how many letters / spelling hint
      if (/(mấy chữ|bao nhiêu chữ|chữ cái|đánh vần|chính tả|spell)/i.test(qLow) && state.activeStage === 1 && !canRevealTarget) {
        const lettersOnly = (item.word || "").replace(/[^a-zA-Z]/g, "");
        return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Từ cần điền có <strong>${lettersOnly.length} chữ cái</strong> và bắt đầu bằng chữ <strong>"${escapeHTML((item.word || "")[0].toUpperCase())}"</strong> nhé! Em có thể bấm <strong>💡 Gợi ý</strong> để xem khung chữ chi tiết hơn.`;
      }

      // 5) Student asks to translate or explain the sentence
      if (/(dịch|nghĩa câu|câu này|giải thích|không hiểu|ko hiểu)/i.test(qLow)) {
        if (state.activeStage === 1 && !canRevealTarget) {
          return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Câu này đang miêu tả một <em>${escapeHTML(item.pos)}</em> quen thuộc trong bài <em>My House</em> (chỗ trống <code>______</code> là từ em cần tìm dựa vào ảnh phía trên). Nếu có từ tiếng Anh nào trong câu em chưa rõ nghĩa, cứ gõ thẳng từ đó kèm <em>"là gì"</em> (ví dụ: <em>"garden là gì"</em>) để BipBo giải nghĩa ngay nhé!`;
        }
        if (state.activeStage === 2) {
          return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Trong câu này có một lỗi về <strong>${escapeHTML(item.targetHint || "từ vựng/chính tả")}</strong>. Em nhìn ảnh thật và kiểm tra kỹ từng từ trong câu nhé — nếu chưa rõ nghĩa từ nào cứ gõ thẳng từ đó để BipBo dịch giúp!`;
        }
      }

      // 6) Honest helpful fallback instead of answering off-topic
      return `🧑‍🏫 <strong>Gia sư BipBo:</strong> Hiện kết nối gia sư AI đang tạm gián đoạn nên BipBo chưa hiểu hết ý câu hỏi <em>"${escapeHTML(raw)}"</em>. Em có thể hỏi trực tiếp từng từ tiếng Anh trong câu (ví dụ: <em>"in front of là gì"</em>, <em>"garden nghĩa là gì"</em>) hoặc bấm <strong>💡 Gợi ý</strong> để BipBo hỗ trợ ngay nhé!`;
    }

    async function handleTutorQuestion(userText, item, sess) {
      const targetInfo = state.activeStage === 2
        ? `Buggy="${item.wrong}" | Correct="${item.correct}" | Rule="${item.explain}"`
        : `Word="${item.word}" (${item.pos}, ${item.ipa}, VI="${item.vi}", Prompt="${item.desc}", Note="${item.note || ""}"${item.lockedPrompt && item.imageCaption ? `, STRICT_IMAGE_LOCK="${item.imageCaption}" — NEVER invent a different scene/objects outside this image!` : ""})`;
      const revealRule = state.activeStage === 3
        ? "STAGE 3 RULE: NEVER write a complete example sentence for the student to copy—only explain vocabulary meaning, usage, or ask guiding questions so the student creates their own sentence!"
        : (sess.awaitingNext
          ? "The student already finished this item; you may freely discuss the word and give extra examples."
          : `The student has NOT solved this item yet—NEVER spoil or reveal the hidden target answer ("${item.word || item.correct}") directly. HOWEVER, if the student asks about ANY OTHER word/phrase in the sentence (e.g., "in front of là gì", "garden là gì", "grandmother nghĩa là gì"), you MUST directly and accurately answer THAT EXACT question in clear, friendly Vietnamese for Grade 6 first, then gently connect it back to the blank!`);
      const sys = `${state.chatbotConfig.systemPrompt}\nMODE: TUTOR_MODE. Student: ${state.studentName} (${state.cefrLevel}).\nCURRENT QUESTION CONTEXT: ${targetInfo}.\nCRITICAL TUTOR RULE: Always read and directly answer the student's EXACT question first (e.g., if they ask the meaning of another word/phrase in the prompt, translate and explain THAT word/phrase clearly in Vietnamese!). Never ignore their question to talk about something else.\n${revealRule}`;
      const reply = await callGeminiProxy([{ role: "system", content: sys }, ...sess.apiHistory.slice(-6), { role: "user", content: userText }]);
      if (reply) {
        const clean = reply.replace(/\s*\[PASS\]\s*/gi, "").trim();
        sess.apiHistory.push({ role: "user", content: userText }, { role: "assistant", content: clean });
        return escapeHTML(clean).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
      }
      return resolveLocalTutorAnswer(userText, item, sess);
    }

    // =========================================================================
    // 8. RENDERING HUD, MAP & CHAT-CENTRIC STREAM
    // =========================================================================
    function getUnit2StarsCount() { return (state.progress.s1 ? 1 : 0) + (state.progress.s2 ? 1 : 0) + (state.progress.s3 ? 1 : 0); }

    function renderHUD() {
      const pct = Math.round((getUnit2StarsCount() / 3) * 100);
      document.getElementById("hud-student-name").textContent = state.studentName;
      document.getElementById("unit-student-name").textContent = state.studentName;
      document.getElementById("hud-level-badge").textContent = state.cefrLevel;
      document.getElementById("unit-level-badge").textContent = state.cefrLevel;
      document.getElementById("hud-xp-map").textContent = `${state.xp} XP`;
      document.getElementById("hud-xp-unit").textContent = `${state.xp} XP`;
      document.getElementById("hud-streak-map").textContent = String(state.streak);
      document.getElementById("hud-streak-unit").textContent = String(state.streak);
      document.getElementById("hud-memory-pct").textContent = `${pct}%`;
      document.getElementById("hud-memory-bar").style.width = `${pct}%`;
      document.getElementById("hud-robot-img").src = pct === 100 ? ROBOT_IMG.happy : ROBOT_IMG.glitch;

      const bgmLabel = state.bgmEnabled ? "Lo-fi: Bật" : "Lo-fi: Tắt";
      document.getElementById("bgm-map-label").textContent = bgmLabel;
      document.getElementById("bgm-unit-label").textContent = bgmLabel;
      document.getElementById("btn-sound").innerHTML = `<i data-lucide="${state.soundEnabled ? 'volume-2' : 'volume-x'}" class="w-4 h-4"></i>`;

      const isKb = state.activeStage === 0;
      const kbView = document.getElementById("knowledge-hub-view");
      const chatWs = document.getElementById("chat-workspace");
      const replayBtn = document.getElementById("btn-replay-stage");
      if (kbView) kbView.classList.toggle("hidden", !isKb);
      if (chatWs) chatWs.classList.toggle("hidden", isKb);
      if (replayBtn) replayBtn.classList.toggle("hidden", isKb);

      if (isKb) {
        const pool = state.cefrLevel === "Advanced" ? UNIT2_POOL.stage1Advanced : UNIT2_POOL.stage1;
        const reviewedCount = pool.filter(w => state.reviewedWords && state.reviewedWords[w.word]).length;
        const kbPct = pool.length ? Math.round((reviewedCount / pool.length) * 100) : 0;
        document.getElementById("stage-progress-label").textContent =
          `📚 Tổng hợp kiến thức Unit 2 (${state.cefrLevel}) • Đã ôn ${reviewedCount}/${pool.length} từ`;
        document.getElementById("stage-progress-bar").style.width = `${Math.max(8, kbPct)}%`;
        document.getElementById("tutor-mode-banner").classList.add("hidden");
      } else {
        const sess = getSession();
        if (sess) {
          const total = sess.deck.length || 10;
          const curNum = sess.stageDone ? total : Math.min(sess.qIdx + 1, total);
          document.getElementById("stage-progress-label").textContent =
            `Unit 2 • Chặng ${state.activeStage} • Câu ${curNum}/${total}${sess.reviewMode ? ' (Ôn tập)' : ''}`;
          document.getElementById("stage-progress-bar").style.width = `${Math.round((curNum / total) * 100)}%`;
          document.getElementById("tutor-mode-banner").classList.toggle("hidden", !sess.tutorMode);

          const inp = document.getElementById("chat-input");
          inp.placeholder = sess.tutorMode
            ? "🧑‍🏫 Hỏi gia sư BipBo về từ/câu đang học..."
            : sess.mustRetype
              ? "✍️ Gõ lại chính xác đáp án ở trên để củng cố chính tả..."
              : "Nhập đáp án của em vào đây...";
        }
      }
      if (window.lucide) lucide.createIcons();
    }

    function renderIslandMap() {
      const layer = document.getElementById("island-pins-layer");
      const robotSrc = getUnit2StarsCount() === 3 ? ROBOT_IMG.happy : ROBOT_IMG.glitch;
      layer.innerHTML = MAP_STATIONS.map(st => {
        const cls = st.active ? "pin-active" : (st.theme === "locked-pink" ? "pin-locked-pink" : "pin-locked");
        return `
          <div class="island-pin ${cls}" data-station-id="${st.id}" style="left: ${st.x}%; top: ${st.y}%;">
            ${st.active ? `
              <div class="absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none animate-float">
                <span class="px-2.5 py-0.5 rounded-full bg-yellow-300 border-2 border-slate-900 text-[11px] sm:text-xs font-black text-slate-900 whitespace-nowrap shadow-md mb-1">★ ${st.titleEn}</span>
                <img src="${robotSrc}" alt="BipBo" class="w-11 h-11 sm:w-14 sm:h-14 rounded-full border-3 border-slate-900 bg-white shadow-lg object-cover" />
              </div>
            ` : `<div class="pin-tooltip absolute -top-11 left-1/2 bg-slate-900/90 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap border border-white/30 shadow-lg">🔒 ${st.titleEn}</div>`}
            <button type="button" class="pin-disc" aria-label="${st.titleEn}">
              <span>${st.id}</span>
              ${!st.active ? `<span class="absolute -top-1.5 -right-1.5 text-[10px] bg-slate-900 text-white rounded-full w-4 h-4 flex items-center justify-center border border-white">🔒</span>` : ""}
            </button>
            ${st.active ? `
              <div class="mt-1 flex items-center justify-center gap-0.5 bg-slate-900/80 rounded-full px-2 py-0.5 border border-white/50 text-xs">
                <span class="${state.progress.s1 ? 'text-yellow-300' : 'text-slate-500'}">★</span>
                <span class="${state.progress.s2 ? 'text-yellow-300' : 'text-slate-500'}">★</span>
                <span class="${state.progress.s3 ? 'text-yellow-300' : 'text-slate-500'}">★</span>
              </div>
            ` : ""}
          </div>
        `;
      }).join("");

      layer.querySelectorAll(".island-pin").forEach(el => {
        el.addEventListener("click", () => {
          const id = Number(el.dataset.stationId);
          const st = MAP_STATIONS.find(s => s.id === id);
          if (st && st.active) { playTone("click"); openUnit2(0); }
          else { playTone("locked"); showToast(`🔒 ${st.titleEn} sắp mở khóa theo lộ trình từ Unit 1 → Unit 12! Hãy học Đảo 2 trước nhé!`); }
        });
      });
    }

    function ensureStageSession(stageNum, forceNew = false) {
      if (!forceNew && state.stageSessions[stageNum] && state.stageSessions[stageNum].deck && state.stageSessions[stageNum].deck.length) {
        return state.stageSessions[stageNum];
      }
      const sess = {
        deck: drawFreshDeck(stageNum),
        qIdx: 0, hintStep: 0, idkCount: 0,
        mustRetype: false, awaitingNext: false, tutorMode: false, hadTypoOnQ: false,
        stageDone: false, reviewMode: false, reviewQueue: [],
        chatHistory: [], apiHistory: []
      };
      state.stageSessions[stageNum] = sess;
      pushMissionBubble(stageNum, sess);
      saveState();
      return sess;
    }

    function openUnit2(stageNum = 0) {
      state.view = "unit";
      document.getElementById("view-map").classList.add("hidden");
      document.getElementById("view-unit").classList.remove("hidden");
      switchStagePreserve(stageNum);
    }

    function backToMap() {
      state.view = "map";
      document.getElementById("view-unit").classList.add("hidden");
      document.getElementById("view-map").classList.remove("hidden");
      saveState(); renderHUD(); renderIslandMap();
    }

    // Preserves progress & chat history when switching between Knowledge Hub & Stages 1-3!
    function switchStagePreserve(stageNum) {
      if (stageNum < 0 || stageNum > 3) stageNum = 0;
      state.activeStage = stageNum;
      if (stageNum === 0) {
        updateStageTabs();
        renderHUD();
        renderKnowledgeHub();
      } else {
        ensureStageSession(stageNum, false);
        updateStageTabs();
        renderHUD();
        renderChat();
      }
    }

    function updateStageTabs() {
      document.querySelector(".stage-check-1").textContent = state.progress.s1 ? "✅" : "🔍";
      document.querySelector(".stage-check-2").textContent = state.progress.s2 ? "✅" : "🔧";
      document.querySelector(".stage-check-3").textContent = state.progress.s3 ? "✅" : "✍️";
      document.querySelectorAll(".stage-tab").forEach(tab => {
        const s = Number(tab.dataset.stage);
        const active = s === state.activeStage;
        tab.classList.toggle("bg-amber-300", active && s === 0);
        tab.classList.toggle("bg-sky-400", active && s !== 0);
        tab.classList.toggle("text-slate-900", active);
        tab.classList.toggle("text-slate-700", !active);
      });
    }

    // =========================================================================
    // 8B. KNOWLEDGE SUMMARY HUB (STAGE 0 — BEFORE STAGE 1)
    // =========================================================================
    let kbActiveCategory = "all";
    let kbSearchQuery = "";

    const KB_BASIC_CATS = [
      { id: "all", label: "🌟 Tất cả" },
      { id: "prep", label: "📍 Giới từ vị trí", words: ["behind", "on", "in front of", "between", "under"] },
      { id: "rooms", label: "🏠 Nhà & Phòng", words: ["house", "townhouse", "flat", "room", "living room", "bedroom", "kitchen", "bathroom", "hall", "hotel", "department store"] },
      { id: "furniture", label: "🛋️ Đồ đạc & Gia dụng", words: ["furniture", "lamp", "sink", "dishwasher", "chest of drawers", "fridge", "picture", "toilet", "sofa", "television", "desk", "chopsticks", "bowl", "wall", "school bag", "clock", "computer", "pillow", "window", "wardrobe", "bookshelf"] },
      { id: "family", label: "👨‍👩‍👧 Gia đình & Con người", words: ["family", "parents", "mum", "sister", "brother", "aunt", "uncle", "cousin", "grandmother", "grandfather", "daughter", "people"] },
      { id: "other", label: "✨ Động từ, Tính từ & Khác" }
    ];

    const KB_ADV_CATS = [
      { id: "all", label: "🌟 Tất cả" },
      { id: "arch", label: "🏗️ Kiến trúc & Không gian", words: ["balcony", "attic", "basement", "garage", "ceiling", "chimney", "corridor", "stilt house", "cottage"] },
      { id: "decor", label: "🛋️ Nội thất & Đồ dùng", words: ["fireplace", "curtain", "cushion", "carpet", "mattress", "blanket", "bookcase", "armchair", "chandelier"] },
      { id: "appliances", label: "⚡ Thiết bị gia dụng", words: ["air-conditioner", "microwave", "freezer", "toaster", "vacuum cleaner", "washing machine"] }
    ];

    function getKbItemCategory(item, isAdv) {
      const cats = isAdv ? KB_ADV_CATS : KB_BASIC_CATS;
      const w = (item.word || "").toLowerCase();
      for (const c of cats) {
        if (c.words && c.words.includes(w)) return c.id;
      }
      return isAdv ? "decor" : "other";
    }

    function renderKnowledgeHub() {
      const isAdv = state.cefrLevel === "Advanced";
      const pool = isAdv ? UNIT2_POOL.stage1Advanced : UNIT2_POOL.stage1;
      const cats = isAdv ? KB_ADV_CATS : KB_BASIC_CATS;
      if (!cats.some(c => c.id === kbActiveCategory)) kbActiveCategory = "all";
      if (!state.reviewedWords) state.reviewedWords = {};

      // Level switcher pills
      document.querySelectorAll(".kb-level-btn").forEach(btn => {
        const active = btn.dataset.kbLevel === state.cefrLevel;
        btn.classList.toggle("bg-emerald-400", active && btn.dataset.kbLevel === "Basic");
        btn.classList.toggle("bg-sky-400", active && btn.dataset.kbLevel === "Advanced");
        btn.classList.toggle("text-slate-900", active);
        btn.classList.toggle("text-slate-600", !active);
      });

      const reviewedCount = pool.filter(w => state.reviewedWords[w.word]).length;
      const pill = document.getElementById("kb-reviewed-pill");
      if (pill) pill.textContent = `✓ Đã ôn: ${reviewedCount}/${pool.length} từ`;

      // Category chips with live counts
      const chipsWrap = document.getElementById("kb-category-chips");
      if (chipsWrap) {
        chipsWrap.innerHTML = cats.map(c => {
          const cnt = c.id === "all" ? pool.length : pool.filter(it => getKbItemCategory(it, isAdv) === c.id).length;
          const active = c.id === kbActiveCategory;
          return `<button type="button" data-kb-cat="${c.id}" class="px-3 py-1 rounded-full border-2 text-xs font-extrabold transition ${active ? 'bg-purple-600 text-white border-slate-900 shadow-sm' : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'}">${c.label} <span class="opacity-80">(${cnt})</span></button>`;
        }).join("");
        chipsWrap.querySelectorAll("[data-kb-cat]").forEach(btn => {
          btn.addEventListener("click", () => {
            playTone("click");
            kbActiveCategory = btn.dataset.kbCat;
            renderKnowledgeHub();
          });
        });
      }

      // 5 Prepositions of Place Visual Spotlight (Basic only, when All or Prep and no search)
      const prepBox = document.getElementById("kb-prep-spotlight");
      const prepGrid = document.getElementById("kb-prep-grid");
      const showPrepSpotlight = !isAdv && !kbSearchQuery.trim() && (kbActiveCategory === "all" || kbActiveCategory === "prep");
      if (prepBox && prepGrid) {
        prepBox.classList.toggle("hidden", !showPrepSpotlight);
        if (showPrepSpotlight) {
          const prepOrder = ["on", "under", "behind", "in front of", "between"];
          const prepItems = prepOrder.map(w => UNIT2_POOL.stage1.find(x => x.word.toLowerCase() === w)).filter(Boolean);
          prepGrid.innerHTML = prepItems.map(it => `
            <div class="p-2.5 rounded-2xl bg-white border-2 border-slate-800/80 shadow-sm flex flex-col gap-1.5">
              <div class="w-full aspect-[4/3] rounded-xl border border-slate-300 overflow-hidden bg-slate-50">${renderVisualAsset(it)}</div>
              <div class="flex items-center justify-between gap-1">
                <span class="font-cartoon text-sm sm:text-base font-bold text-slate-900">${escapeHTML(it.word)}</span>
                <div class="flex items-center gap-1">
                  <button type="button" data-kb-speak="${escapeHTML(it.word)}" data-kb-rate="0.95" class="w-6 h-6 rounded-full bg-sky-100 hover:bg-sky-200 border border-slate-800 text-[11px] flex items-center justify-center" title="Nghe chuẩn">🔊</button>
                  <button type="button" data-kb-speak="${escapeHTML(it.word)}" data-kb-rate="0.55" class="w-6 h-6 rounded-full bg-amber-100 hover:bg-amber-200 border border-slate-800 text-[11px] flex items-center justify-center" title="Nghe chậm">🐢</button>
                </div>
              </div>
              <div class="text-[11px] font-bold text-slate-500">${escapeHTML(it.ipa || "")}</div>
              <div class="inline-block self-start px-2 py-0.5 rounded-full bg-emerald-100 text-[11px] font-extrabold text-emerald-900">${escapeHTML(it.vi)}</div>
            </div>
          `).join("");
        }
      }

      // Filter vocabulary items
      const q = kbSearchQuery.trim().toLowerCase();
      const filtered = pool.filter(it => {
        if (kbActiveCategory !== "all" && getKbItemCategory(it, isAdv) !== kbActiveCategory) return false;
        if (!q) return true;
        return (it.word || "").toLowerCase().includes(q)
          || (it.vi || "").toLowerCase().includes(q)
          || (it.pos || "").toLowerCase().includes(q);
      });

      const countLbl = document.getElementById("kb-count-label");
      if (countLbl) countLbl.textContent = `Đang hiện ${filtered.length}/${pool.length} từ`;

      const grid = document.getElementById("kb-vocab-grid");
      if (grid) {
        if (!filtered.length) {
          grid.innerHTML = `<div class="col-span-full p-8 rounded-3xl bg-white border-2 border-dashed border-slate-300 text-center text-sm font-bold text-slate-500">Không tìm thấy từ nào khớp với “${escapeHTML(kbSearchQuery)}”. Thử xóa ô tìm kiếm hoặc chọn nhóm khác nhé!</div>`;
        } else {
          grid.innerHTML = filtered.map(it => {
            const done = Boolean(state.reviewedWords[it.word]);
            const hasImg = hasVisualAsset(it);
            return `
              <article class="p-3.5 rounded-2xl bg-white border-2 ${done ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-800/80'} shadow-sm flex flex-col justify-between gap-2.5 transition">
                <div class="space-y-2">
                  <div class="flex items-start gap-3">
                    ${hasImg
                      ? `<div class="w-20 h-16 rounded-xl border border-slate-300 overflow-hidden bg-slate-50 shrink-0">${renderVisualAsset(it)}</div>`
                      : `<div class="w-20 h-16 rounded-xl border border-slate-300 bg-gradient-to-br from-sky-100 to-purple-100 flex items-center justify-center text-2xl shrink-0">📖</div>`}
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="flex items-center justify-between gap-1 flex-wrap">
                        <h4 class="font-cartoon text-base sm:text-lg font-bold text-slate-900 leading-tight break-words">${escapeHTML(it.word)}</h4>
                        <span class="px-2 py-0.5 rounded-full bg-purple-100 text-[10px] font-extrabold text-purple-900 shrink-0">${escapeHTML(it.pos || "noun")}</span>
                      </div>
                      <div class="text-xs font-bold text-slate-500">${escapeHTML(it.ipa || "")}</div>
                      <div class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-900">${escapeHTML(it.vi)}</div>
                    </div>
                  </div>
                  ${it.note ? `<p class="text-[11px] font-bold text-slate-600 bg-amber-50/90 border border-amber-200 rounded-xl px-2.5 py-1.5 leading-snug">💡 ${escapeHTML(it.note)}</p>` : ""}
                </div>
                <div class="flex items-center justify-between gap-1.5 pt-2 border-t border-slate-100">
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-kb-speak="${escapeHTML(it.word)}" data-kb-rate="0.95" class="px-2.5 py-1 rounded-full bg-sky-100 hover:bg-sky-200 border border-slate-800 text-[11px] font-extrabold text-slate-900">🔊 Nghe</button>
                    <button type="button" data-kb-speak="${escapeHTML(it.word)}" data-kb-rate="0.55" class="px-2.5 py-1 rounded-full bg-amber-100 hover:bg-amber-200 border border-slate-800 text-[11px] font-extrabold text-slate-900">🐢 Chậm</button>
                  </div>
                  <button type="button" data-kb-toggle="${escapeHTML(it.word)}" class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold transition ${done ? 'bg-emerald-500 text-white border-emerald-700' : 'bg-slate-100 hover:bg-emerald-100 text-slate-700 border-slate-300'}">${done ? '✓ Đã thuộc' : '○ Đánh dấu'}</button>
                </div>
              </article>
            `;
          }).join("");
        }
      }

      // Bind audio & mastered buttons inside Knowledge Hub
      document.querySelectorAll("#knowledge-hub-view [data-kb-speak]").forEach(btn => {
        btn.addEventListener("click", () => speakEnglish(btn.dataset.kbSpeak, parseFloat(btn.dataset.kbRate) || 0.95));
      });
      document.querySelectorAll("#knowledge-hub-view [data-kb-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          const w = btn.dataset.kbToggle;
          if (!state.reviewedWords) state.reviewedWords = {};
          state.reviewedWords[w] = !state.reviewedWords[w];
          playTone(state.reviewedWords[w] ? "success" : "click");
          saveState();
          renderHUD();
          renderKnowledgeHub();
        });
      });
    }

    // Mission Bubble:
    // - Stage 1: Image & Audio HIDDEN initially! Shows POS badge + Description/MCQ/Cloze/Match first!
    // - Stage 2: Shows clear target structure hint (WITHOUT revealing is/are!) + illustration!
    // - Stage 3: Shows target word + POS + target structure hint (audio locked until student writes a valid sentence)!
    // - Stage 4 (Challenge Zone): Model room description with guided checklist + live paragraph assembly!
    function pushMissionBubble(stageNum, sess) {
      const item = sess.deck[sess.qIdx];
      const num = sess.qIdx + 1, total = sess.deck.length;
      let html = "";

      if (stageNum === 1) {
        const promptText = item.lockedPrompt ? item.desc : (state.cefrLevel === "Advanced" ? (item.promptB1 || item.desc) : item.desc);
        const fmtLabels = { mcq: "Trắc nghiệm chọn từ", cloze: "FILL IN THE BLANK", match: "Ghép cặp đúng phòng", recall: "Nhớ nghĩa & chính tả" };
        const showMC = Boolean(item.options && item.options.length);
        const mcHTML = showMC ? `
          <div class="pt-2 flex flex-wrap gap-2">
            ${shuffleArray(item.options).map(opt => `<button type="button" data-mc-answer="${escapeHTML(opt)}" class="comic-btn px-3.5 py-1.5 rounded-full bg-white hover:bg-sky-100 text-xs sm:text-sm font-extrabold text-slate-900">${escapeHTML(opt)}</button>`).join("")}
          </div>
        ` : "";

        html = `
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full bg-sky-200 border border-slate-800 text-[11px] font-black text-slate-900">🔍 CÂU ${num}/${total} • ${fmtLabels[item.format] || "Đoán từ"}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-purple-100 border border-purple-400 text-[11px] font-extrabold text-purple-900">Từ loại: ${escapeHTML(item.pos)}</span>
            </div>
            ${hasVisualAsset(item) ? `<div class="w-full max-w-[240px] aspect-[22/15] rounded-2xl border-2 border-slate-800 overflow-hidden bg-white shadow-sm">${renderVisualAsset(item)}</div>` : ""}
            <div class="p-3 rounded-2xl bg-amber-100/90 border border-amber-300 font-extrabold text-slate-900 text-sm sm:text-base">
              “${escapeHTML(promptText)}”
            </div>
            <div class="text-[11px] font-bold text-slate-500">🔒 Loa phát âm chỉ mở sau khi em điền đúng từ (bấm <strong>💡 Gợi ý 1/3</strong> để xem nghĩa tiếng Việt).</div>
            ${mcHTML}
          </div>
        `;
      } else if (stageNum === 2) {
        html = `
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full bg-rose-200 border border-slate-800 text-[11px] font-black text-slate-900">🔧 CÂU ${num}/${total} • SOÁT LỖI TỪ VỰNG & CHÍNH TẢ</span>
              <span class="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-400 text-[11px] font-extrabold text-amber-900">🎯 ${escapeHTML(item.targetHint)}</span>
            </div>
            <div class="w-full max-w-[260px] aspect-[22/15] rounded-2xl border-2 border-slate-800 overflow-hidden shadow-sm">${renderVisualAsset(item)}</div>
            <div class="p-3 rounded-2xl bg-rose-100/90 border border-rose-300 font-extrabold text-rose-950 text-sm sm:text-base">🚨 “${escapeHTML(item.wrong)}”</div>
            <button type="button" data-fill-input="${escapeHTML(item.wrong)}" class="px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 border border-slate-800 text-xs font-extrabold text-slate-900">✏️ Đưa câu xuống ô nhập để sửa</button>
          </div>
        `;
      } else if (stageNum === 3) {
        html = `
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full bg-violet-200 border border-slate-800 text-[11px] font-black text-slate-900">✍️ CÂU ${num}/${total} • ĐẶT CÂU CÁ NHÂN</span>
              <span class="px-2.5 py-0.5 rounded-full bg-purple-100 border border-purple-400 text-[11px] font-extrabold text-purple-900">Từ loại: ${escapeHTML(item.pos)}</span>
            </div>
            <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div class="w-36 aspect-[22/15] rounded-2xl border-2 border-slate-800 overflow-hidden shrink-0">${renderVisualAsset(item)}</div>
              <div class="space-y-1">
                <div class="font-cartoon text-xl font-bold text-slate-900">${escapeHTML(item.word)} <span class="text-xs font-bold text-slate-500">${escapeHTML(item.ipa)}</span></div>
                <div class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-800">${escapeHTML(item.vi)}</div>
                <p class="text-xs font-extrabold text-purple-800">🎯 ${escapeHTML(item.targetStructure)}</p>
              </div>
            </div>
            <div class="text-xs font-bold text-slate-600">✍️ Hãy tự đặt <strong>1 câu tiếng Anh hoàn chỉnh</strong> về ngôi nhà của em có dùng từ <strong>${escapeHTML(item.word)}</strong> nhé!</div>
          </div>
        `;
      }

      sess.chatHistory.push({ sender: "bot", html });
    }

    function renderChat() {
      const sess = getSession();
      if (!sess) return;
      const feed = document.getElementById("chat-messages");
      const robotSrc = getUnit2StarsCount() === 3 ? ROBOT_IMG.happy : ROBOT_IMG.glitch;
      const lastIdx = sess.chatHistory.length - 1;

      feed.innerHTML = sess.chatHistory.map((m, idx) => {
        if (m.sender === "user") {
          return `<div class="flex justify-end pop-in"><div class="max-w-[82%] px-4 py-2.5 rounded-3xl rounded-br-md bg-purple-600 text-white shadow-sm font-bold text-sm sm:text-base">${escapeHTML(m.text)}</div></div>`;
        }

        let inlineActions = "";
        if (idx === lastIdx && !m._typingId && !sess.stageDone) {
          if (sess.awaitingNext) {
            const isLast = sess.qIdx >= sess.deck.length - 1;
            inlineActions = `
              <div class="flex flex-wrap gap-2 mt-2.5">
                <button type="button" id="btn-inline-tutor" class="comic-btn px-3.5 py-1.5 rounded-full ${sess.tutorMode ? 'bg-violet-500 text-white' : 'bg-violet-200 hover:bg-violet-300 text-slate-900'} text-xs font-extrabold">🧑‍🏫 Hỏi gia sư</button>
                <button type="button" id="btn-inline-next" class="comic-btn px-4 py-1.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-xs sm:text-sm font-cartoon font-bold text-slate-900">${isLast ? '🏆 Hoàn thành Chặng →' : '➡️ Câu tiếp theo'}</button>
              </div>
            `;
          } else {
            // Stage-aware Hint labels; "Give me an example" only in Stage 1 (locked before hintStep >= 1); NO "I don't know" button!
            const hintLabel = state.activeStage === 1
              ? (sess.hintStep === 0 ? "💡 Gợi ý (1/3: Nghĩa Tiếng Việt)" : sess.hintStep === 1 ? "💡 Gợi ý (2/3: Chữ cái đầu)" : sess.hintStep === 2 ? "💡 Gợi ý (3/3: Thêm chữ)" : "📖 Xem đáp án")
              : state.activeStage === 2
                ? (sess.hintStep === 0 ? "💡 Gợi ý (1/3: Rà soát)" : sess.hintStep === 1 ? "💡 Gợi ý (2/3: Vùng lỗi)" : sess.hintStep === 2 ? "💡 Gợi ý (3/3: Giải thích)" : "📖 Xem đáp án")
                : (sess.hintStep === 0 ? "💡 Gợi ý (1/3: Ý tưởng)" : sess.hintStep === 1 ? "💡 Gợi ý (2/3: Cấu trúc)" : "💡 Gợi ý (3/3: Khung câu)");
            const showHintBtn = !sess.mustRetype && !(state.activeStage === 3 && sess.hintStep >= 3);
            const exLocked = state.activeStage === 1 && sess.hintStep < 1;
            inlineActions = `
              <div class="flex flex-wrap gap-2 mt-2.5">
                ${showHintBtn ? `<button type="button" id="btn-inline-hint" class="comic-btn px-3.5 py-1.5 rounded-full bg-amber-300 hover:bg-amber-200 text-xs font-extrabold text-slate-900">${hintLabel}</button>` : ""}
                ${state.activeStage === 1 && !sess.mustRetype ? `<button type="button" id="btn-inline-example" ${exLocked ? 'disabled title="Mở khóa sau Gợi ý 1/3"' : ''} class="comic-btn px-3.5 py-1.5 rounded-full bg-sky-200 hover:bg-sky-300 text-xs font-extrabold text-slate-900">${exLocked ? '🔒 Ví dụ (___)' : '💬 Ví dụ (___)'}</button>` : ""}
                <button type="button" id="btn-inline-tutor" class="comic-btn px-3.5 py-1.5 rounded-full ${sess.tutorMode ? 'bg-violet-500 text-white' : 'bg-violet-200 hover:bg-violet-300 text-slate-900'} text-xs font-extrabold">🧑‍🏫 ${sess.tutorMode ? 'Tắt gia sư' : 'Hỏi gia sư'}</button>
              </div>
            `;
          }
        } else if (idx === lastIdx && sess.stageDone && sess.reviewQueue && sess.reviewQueue.length > 0) {
          inlineActions = `
            <div class="flex flex-wrap gap-2 mt-2.5">
              <button type="button" id="btn-inline-review" class="comic-btn px-4 py-1.5 rounded-full bg-amber-300 hover:bg-amber-200 text-xs sm:text-sm font-cartoon font-bold text-slate-900">🔁 Ôn lại ${sess.reviewQueue.length} câu chưa tự làm được</button>
            </div>
          `;
        }

        return `
          <div class="flex items-start gap-2.5 pop-in">
            <img src="${robotSrc}" alt="BipBo" class="w-9 h-9 rounded-full border-2 border-slate-800 bg-white object-cover shrink-0 mt-0.5" />
            <div class="max-w-[88%] flex-1">
              <div class="px-4 py-3 rounded-3xl rounded-tl-md bg-white text-slate-800 border-2 border-slate-800/15 shadow-sm font-bold text-sm sm:text-base leading-relaxed">${m.html}</div>
              ${inlineActions}
            </div>
          </div>
        `;
      }).join("");

      feed.querySelectorAll("[data-speak-text]").forEach(btn => btn.addEventListener("click", () => speakEnglish(btn.dataset.speakText, parseFloat(btn.dataset.speakRate) || 0.95)));
      feed.querySelectorAll("[data-fill-input]").forEach(btn => btn.addEventListener("click", () => { const inp = document.getElementById("chat-input"); inp.value = btn.dataset.fillInput; inp.focus(); playTone("click"); }));
      feed.querySelectorAll("[data-mc-answer]").forEach(btn => btn.addEventListener("click", () => {
        if (sess.awaitingNext || sess.stageDone) return;
        sess.tutorMode = false;
        document.getElementById("chat-input").value = btn.dataset.mcAnswer;
        handleChatSubmit(new Event("submit"));
      }));

      document.getElementById("btn-inline-hint")?.addEventListener("click", triggerProgressiveHint);
      document.getElementById("btn-inline-example")?.addEventListener("click", triggerMaskedExample);
      document.getElementById("btn-inline-tutor")?.addEventListener("click", toggleTutorMode);
      document.getElementById("btn-inline-next")?.addEventListener("click", () => { playTone("click"); advanceQuestion(); });
      document.getElementById("btn-inline-review")?.addEventListener("click", startReviewQueue);

      feed.scrollTop = feed.scrollHeight;
      if (window.lucide) lucide.createIcons();
    }

    // =========================================================================
    // 9. TIERED SCAFFOLDING: HINT (3 LEVELS), MASKED EXAMPLE, MAX 5 IDK, REVIEW QUEUE
    // =========================================================================
    function addToReviewQueue(sess, item) {
      if (!sess.reviewQueue.some(x => x.id === item.id)) sess.reviewQueue.push(item);
    }

    function revealAnswerAndRequireRetype(sess, item, reasonMsg) {
      sess.mustRetype = true;
      state.streak = 0;
      addToReviewQueue(sess, item);
      if (state.activeStage === 1) {
        sess.chatHistory.push({
          sender: "bot",
          html: `${reasonMsg}<br>📖 <strong>Đáp án: <span class="px-2 py-0.5 rounded-lg bg-yellow-200 text-slate-900">${escapeHTML(item.word)}</span></strong> (${escapeHTML(item.pos)} — ${escapeHTML(item.vi)}).<ol class="list-decimal list-inside text-xs font-bold text-slate-700 mt-1.5 space-y-0.5">${(item.examples || []).slice(0, 3).map(e => `<li>${escapeHTML(e)}</li>`).join("")}</ol><div class="mt-2 text-xs sm:text-sm font-extrabold text-purple-800">✍️ Em hãy <strong>gõ lại chính xác từ "${escapeHTML(item.word)}"</strong> để mở khóa phát âm và sang câu tiếp nhé!</div>`
        });
      } else if (state.activeStage === 2) {
        sess.chatHistory.push({
          sender: "bot",
          html: `${reasonMsg}<br>📖 <strong>Câu đúng: <span class="px-2 py-0.5 rounded-lg bg-yellow-200 text-slate-900">${escapeHTML(item.correct)}</span></strong><div class="mt-1.5 text-xs font-extrabold text-purple-800">✍️ Em hãy <strong>gõ lại câu đúng</strong> ở trên để mở khóa thẻ lý thuyết & phát âm nhé!</div>`
        });
      } else {
        sess.chatHistory.push({
          sender: "bot",
          html: `${reasonMsg}<br>📖 Em hãy gõ lại 1 câu mẫu sau để luyện tay nhé: <strong>"${escapeHTML(item.examples[0])}"</strong>`
        });
      }
      saveState(); renderHUD(); renderChat();
    }

    function triggerProgressiveHint() {
      const sess = getSession();
      if (!sess || sess.awaitingNext || sess.stageDone || sess.mustRetype) return;
      sess.tutorMode = false;
      const item = sess.deck[sess.qIdx];
      sess.hintStep++;
      playTone("hint");

      if (state.activeStage === 1) {
        if (sess.hintStep === 1) {
          // Level 1: Vietnamese meaning + short nuance clue (image is already shown with the question!)
          sess.chatHistory.push({
            sender: "bot",
            html: `💡 <strong>Gợi ý 1/3 (Nghĩa Tiếng Việt):</strong> <span class="px-2 py-0.5 rounded-lg bg-amber-200 font-extrabold text-slate-900">${escapeHTML(item.vi)}</span> <span class="text-xs text-slate-500">(${escapeHTML(item.pos)})</span>${item.hintNuance ? `<div class="mt-1 text-xs font-bold text-slate-600">📌 ${escapeHTML(item.hintNuance)}</div>` : ""}`
          });
        } else if (sess.hintStep === 2) {
          // Level 2: First letter of EVERY word (e.g., W _ _ _ _ _ _  M _ _ _ _ _ _)
          sess.chatHistory.push({
            sender: "bot",
            html: `💡 <strong>Gợi ý 2/3 (Chữ cái đầu mỗi từ):</strong><div class="mt-2 flex flex-wrap">${buildHintFrameHTML(item.word, 2)}</div>`
          });
        } else if (sess.hintStep === 3) {
          // Level 3: Reveal more letters
          sess.chatHistory.push({
            sender: "bot",
            html: `💡 <strong>Gợi ý 3/3 (Mở thêm chữ cái):</strong><div class="mt-2 flex flex-wrap">${buildHintFrameHTML(item.word, 3)}</div>`
          });
        } else {
          revealAnswerAndRequireRetype(sess, item, "🌟 Em đã mở hết 3 cấp gợi ý rồi!");
          return;
        }
      } else if (state.activeStage === 2) {
        if (sess.hintStep === 1) sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 1/3:</strong> Hãy tự rà soát lại phần <strong>${escapeHTML(item.targetHint)}</strong> nhé — có chỗ nào chưa khớp tranh hoặc sai số ít/số nhiều không?` });
        else if (sess.hintStep === 2) sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 2/3 (Vùng lỗi):</strong> Chú ý cụm <span class="px-1.5 py-0.5 rounded bg-amber-200 font-extrabold">${escapeHTML(item.bugHighlight)}</span> trong câu!` });
        else if (sess.hintStep === 3) sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 3/3 (Giải thích):</strong> ${escapeHTML(item.explain)}` });
        else { revealAnswerAndRequireRetype(sess, item, "🌟 Em đã xem hết 3 cấp gợi ý!"); return; }
      } else {
        if (sess.hintStep === 1) sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 1/3 (Ý tưởng):</strong> Nghĩ về ngôi nhà thật của em xem có <strong>${escapeHTML(item.word)}</strong> không, có mấy cái hoặc nó ở đâu nhé!` });
        else if (sess.hintStep === 2) sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 2/3 (Cấu trúc):</strong> ${escapeHTML(item.targetStructure)}` });
        else sess.chatHistory.push({ sender: "bot", html: `💡 <strong>Gợi ý 3/3 (Khung câu):</strong> Thử ghép theo khung: <em>[Chủ ngữ / There is hoặc There are] + [${escapeHTML(item.word)}] + [vị trí / tính từ mô tả]</em> — em tự viết câu của riêng mình nhé!` });
      }
      saveState(); renderHUD(); renderChat();
    }

    // Separate "Give me an Example" button — ALWAYS masks target word with ___ before answering, shows full extra example after answering!
    function triggerMaskedExample() {
      const sess = getSession();
      if (!sess) return;
      const item = sess.deck[sess.qIdx];
      playTone("hint");
      if (sess.awaitingNext) {
        const extra = (item.examples || [])[2] || (item.examples || [])[0] || item.correct;
        sess.chatHistory.push({ sender: "bot", html: `💬 <strong>Ví dụ mở rộng (giữ nguyên từ hiện tại):</strong> <em>"${escapeHTML(extra)}"</em>` });
      } else {
        const rawEx = (item.examples || [])[1] || (item.examples || [])[0] || "";
        const masked = maskWordInExample(rawEx, item.word);
        sess.chatHistory.push({ sender: "bot", html: `💬 <strong>Ví dụ ngữ cảnh (từ mục tiêu đã được che):</strong><br><em>“${escapeHTML(masked)}”</em><br><span class="text-xs text-slate-500">Dựa vào ngữ cảnh câu trên, em đoán từ nào điền vào chỗ trống?</span>` });
      }
      saveState(); renderChat();
    }

    function toggleTutorMode() {
      const sess = getSession();
      if (!sess) return;
      sess.tutorMode = !sess.tutorMode;
      playTone("click");
      if (sess.tutorMode) {
        sess.chatHistory.push({ sender: "bot", html: `🧑‍🏫 <strong>Chế độ Hỏi Gia Sư đã bật!</strong> Em cứ hỏi bất cứ câu hỏi nào về bài hiện tại (nghĩa, cách dùng...) — BipBo sẽ giải đáp mà không chấm sai nhé!` });
      } else {
        showToast("✅ Đã tắt chế độ Hỏi gia sư — em nhập đáp án để nộp bài nhé!");
      }
      saveState(); renderHUD(); renderChat();
      document.getElementById("chat-input").focus();
    }

    function startReviewQueue() {
      const sess = getSession();
      if (!sess || !sess.reviewQueue.length) return;
      sess.deck = [...sess.reviewQueue];
      sess.reviewQueue = [];
      sess.qIdx = 0; sess.hintStep = 0;
      sess.mustRetype = false; sess.awaitingNext = false; sess.stageDone = false; sess.reviewMode = true;
      sess.chatHistory.push({ sender: "bot", html: `🔁 <strong>Bắt đầu ôn tập lại ${sess.deck.length} câu em chưa tự làm được lúc nãy!</strong> Cố lên nhé ${escapeHTML(state.studentName)}!` });
      pushMissionBubble(state.activeStage, sess);
      saveState(); renderHUD(); renderChat();
    }

    function advanceQuestion() {
      const sess = getSession();
      if (!sess) return;
      sess.tutorMode = false; sess.awaitingNext = false; sess.mustRetype = false;
      sess.hintStep = 0; sess.hadTypoOnQ = false; sess.apiHistory = [];

      if (sess.qIdx < sess.deck.length - 1) {
        sess.qIdx++;
        pushMissionBubble(state.activeStage, sess);
      } else {
        sess.stageDone = true;
        state.progress[`s${state.activeStage}`] = true;
        awardXP(25, `stage_${state.activeStage}_done`);
        if (typeof confetti === "function") confetti({ particleCount: 75, spread: 75, origin: { y: 0.6 } });
        const revNote = sess.reviewQueue.length
          ? `<br>📌 Em có <strong>${sess.reviewQueue.length} câu</strong> cần ôn lại — bấm nút <strong>🔁 Ôn lại</strong> bên dưới để chinh phục 100% nhé!`
          : `<br>🌟 Tuyệt đỉnh! Em đã tự vượt qua toàn bộ không sót câu nào!`;
        sess.chatHistory.push({ sender: "bot", html: `🏆 <strong>HOÀN THÀNH CHẶNG ${state.activeStage} (+25 ⭐)!</strong>${revNote}` });
        updateStageTabs();
      }
      saveState(); renderHUD(); renderChat();
    }

    // =========================================================================
    // 10. CHAT SUBMIT: STRICT CONTEXT LOCK, PLURAL -S/-ES CHECK, "ALREADY CORRECT" HANDLER, CHALLENGE PARAGRAPH BUILDER
    // =========================================================================
    async function handleChatSubmit(e) {
      e.preventDefault();
      const sess = getSession();
      const inp = document.getElementById("chat-input");
      const text = inp.value.trim();
      if (!text || !sess || sess.stageDone) return;

      const item = sess.deck[sess.qIdx];
      inp.value = "";
      sess.chatHistory.push({ sender: "user", text });

      // 1) TUTOR MODE (auto-exit and grade if student submits the exact correct answer!)
      const isDirectAnswer = !sess.awaitingNext && (
        (state.activeStage === 1 && isExactWordMatch(text, item.word, item.desc)) ||
        (state.activeStage === 2 && (normalizeText(text) === normalizeText(item.correct) || (item.altCorrect || []).map(normalizeText).includes(normalizeText(text))))
      );
      if (sess.tutorMode && isDirectAnswer) {
        sess.tutorMode = false;
      }
      if (sess.tutorMode) {
        const tid = "t_" + Date.now();
        sess.chatHistory.push({ sender: "bot", _typingId: tid, html: `<span class="text-slate-400 italic">🧑‍🏫 Gia sư BipBo đang giải đáp...</span>` });
        renderChat();
        const ans = await handleTutorQuestion(text, item, sess);
        sess.chatHistory = sess.chatHistory.filter(m => m._typingId !== tid);
        sess.chatHistory.push({ sender: "bot", html: ans });
        awardXP(2, "tutor_qa");
        saveState(); renderChat();
        return;
      }

      // 2) ALREADY PASSED -> KEEP CURRENT WORD UNTIL STUDENT CLICKS NEXT!
      if (sess.awaitingNext) {
        const tid = "t_" + Date.now();
        sess.chatHistory.push({ sender: "bot", _typingId: tid, html: `<span class="text-slate-400 italic">🧑‍🏫 Gia sư BipBo đang trả lời...</span>` });
        renderChat();
        const ans = await handleTutorQuestion(text, item, sess);
        sess.chatHistory = sess.chatHistory.filter(m => m._typingId !== tid);
        sess.chatHistory.push({ sender: "bot", html: ans });
        saveState(); renderChat();
        return;
      }

      // 4) STAGE 1: CONTEXT LOCK + SPELLING CONSOLIDATION
      if (state.activeStage === 1) {
        if (isExactWordMatch(text, item.word, item.desc)) {
          playTone("success");
          speakEnglish(item.word, 0.95); // Audio unlocked & auto-played ONLY now!
          sess.awaitingNext = true;
          const xp = sess.mustRetype ? 5 : sess.hadTypoOnQ ? 8 : 10;
          if (!sess.mustRetype) incrementStreak();
          awardXP(xp, `s1_${item.id}`);
          sess.chatHistory.push({ sender: "bot", html: `🎉 <strong>Chính xác!</strong> (+${xp} ⭐)${buildVocabCardHTML(1, item)}` });
          saveState(); renderHUD(); renderChat();
          return;
        }
        // Reject answers that include extra/unrelated words around the target word (e.g., "skibidi toilet")!
        if (containsExtraJunkAroundWord(text, item.word)) {
          state.streak = 0; playTone("oops");
          sess.chatHistory.push({
            sender: "bot",
            html: `⚠️ <strong>Chưa hợp lệ!</strong> Em đang gõ kèm từ thừa xung quanh đáp án (<em>"${escapeHTML(text)}"</em>). Ở Chặng 1, em hãy chỉ gõ <strong>đúng từ cần điền</strong> vào chỗ trống thôi nhé!`
          });
          saveState(); renderHUD(); renderChat();
          return;
        }
        // Check if student typed ANOTHER Unit 2 word -> Context Lock!
        const normT = normalizeText(text);
        const activeS1Pool = state.cefrLevel === "Advanced" ? UNIT2_POOL.stage1Advanced : UNIT2_POOL.stage1;
        const other = activeS1Pool.find(w => w.id !== item.id && normalizeText(w.word) === normT);
        if (other) {
          state.streak = 0; playTone("oops");
          sess.chatHistory.push({
            sender: "bot",
            html: `🧭 Khoan đã! <strong>${escapeHTML(other.word)}</strong> (${escapeHTML(other.vi)}) là một từ khác trong Unit 2 — không phải từ mục tiêu của câu này đâu. Em quay lại đọc kỹ mô tả hoặc bấm <strong>💡 Gợi ý</strong> để mở ảnh nhé!`
          });
          saveState(); renderHUD(); renderChat();
          return;
        }
        // Close spelling typo -> encourage & wait for accurate spelling
        if (levenshtein(normT, normalizeText(item.word)) <= 2 && normT.length >= 3) {
          sess.hadTypoOnQ = true; playTone("hint");
          sess.chatHistory.push({
            sender: "bot",
            html: `⚡ <strong>Nhận diện đúng từ rồi!</strong> Nhưng <em>"${escapeHTML(text)}"</em> còn lệch 1–2 chữ cái (từ chuẩn có <strong>${item.word.length}</strong> ký tự). Hãy sửa lại chính tả thật chuẩn nhé!`
          });
          saveState(); renderChat();
          return;
        }
        state.streak = 0; playTone("oops");
        sess.chatHistory.push({
          sender: "bot",
          html: `🤔 Chưa đúng từ mục tiêu rồi! Em bấm <strong>💡 Gợi ý</strong> (mở ảnh/chữ cái đầu) hoặc <strong>🧑‍🏫 Hỏi gia sư</strong> nếu em đang muốn hỏi nghĩa nhé!`
        });
        saveState(); renderHUD(); renderChat();
        return;
      }

      // 5) STAGE 2: PLURAL -S/-ES CHECK + "SENTENCE IS ALREADY CORRECT" HANDLER + FAIR TEACHER
      if (state.activeStage === 2) {
        const normU = normalizeText(text);

        // Recognize when student thinks the buggy sentence is already correct!
        if (/^(it is correct|its correct|correct|right|no error|no mistake|cau nay dung roi|dung roi|khong sai|khong co loi)/.test(normU)) {
          playTone("hint");
          sess.chatHistory.push({
            sender: "bot",
            html: `🧐 Em thấy câu này có vẻ đúng đúng không? Thực ra vẫn còn 1 lỗi nhỏ thuộc phần <strong>${escapeHTML(item.targetHint)}</strong> đó! Em thử đọc kỹ lại câu <em>"${escapeHTML(item.wrong)}"</em> và đối chiếu với tranh xem có điểm nào chưa hợp lý nhé!`
          });
          saveState(); renderChat();
          return;
        }

        // Specific plural -s/-es missing check!
        if (item.pluralCheck && item.singularTrap && new RegExp(`\\b${item.singularTrap}\\b`, "i").test(normU) && !new RegExp(`\\b${item.pluralCheck}\\b`, "i").test(normU)) {
          playTone("hint");
          sess.chatHistory.push({
            sender: "bot",
            html: `🔎 <strong>Rất gần rồi!</strong> Em nhớ rà soát thêm đuôi <strong>"-s/-es"</strong> của danh từ số nhiều sau số đếm (<em>${escapeHTML(item.singularTrap)} → ?</em>) rồi gửi lại cả câu nhé!`
          });
          saveState(); renderChat();
          return;
        }

        const exactOK = normU === normalizeText(item.correct) || (item.altCorrect || []).map(normalizeText).includes(normU);
        let passed = exactOK, aiNote = "";
        if (!exactOK) {
          const tid = "t_" + Date.now();
          sess.chatHistory.push({ sender: "bot", _typingId: tid, html: `<span class="text-slate-400 italic">✨ Teacher BipBo đang kiểm tra...</span>` });
          renderChat();
          const sys = `${state.chatbotConfig.systemPrompt}\nSTAGE 2 VOCABULARY & SPELLING CHECK ONLY: Buggy="${item.wrong}" | Reference="${item.correct}" | Rule="${item.explain}". Focus ONLY on vocabulary meaning and spelling accuracy (do NOT test or lecture on grammar rules). If the student fixed the vocabulary/spelling error accurately, praise warmly and append [PASS].`;
          const aiRes = await callGeminiProxy([{ role: "system", content: sys }, { role: "user", content: text }]);
          sess.chatHistory = sess.chatHistory.filter(m => m._typingId !== tid);
          if (aiRes) {
            passed = /\[PASS\]/i.test(aiRes);
            aiNote = escapeHTML(aiRes.replace(/\s*\[PASS\]\s*/gi, "")).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
          }
        }

        if (passed) {
          playTone("success");
          speakEnglish(item.correct, 0.95);
          sess.awaitingNext = true;
          const xp = sess.mustRetype ? 5 : 10;
          if (!sess.mustRetype) incrementStreak();
          awardXP(xp, `s2_${item.id}`);
          sess.chatHistory.push({ sender: "bot", html: `${aiNote || `🛠️ <strong>Sửa lỗi quá chuẩn!</strong> (+${xp} ⭐)`}${buildVocabCardHTML(2, item)}` });
          saveState(); renderHUD(); renderChat();
          return;
        }
        state.streak = 0; playTone("oops");
        sess.chatHistory.push({ sender: "bot", html: aiNote || `🔧 Vẫn còn lỗi nhỏ trong câu! Em tự rà soát lại phần <strong>${escapeHTML(item.targetHint)}</strong> hoặc bấm <strong>💡 Gợi ý</strong> nhé!` });
        saveState(); renderHUD(); renderChat();
        return;
      }

      // 6) STAGE 3: PERSONAL SENTENCE + GEMINI RECAST + UNLOCK AUDIO & WORD CARD
      if (state.activeStage === 3) {
        if (!normalizeText(text).includes(normalizeText(item.word)) || text.split(/\s+/).length < 3) {
          playTone("oops");
          sess.chatHistory.push({ sender: "bot", html: `📌 Em nhớ dùng từ mục tiêu <strong>${escapeHTML(item.word)}</strong> trong 1 câu hoàn chỉnh (ít nhất 3 từ) nhé! Nếu muốn hỏi nghĩa, bấm nút <strong>🧑‍🏫 Hỏi gia sư</strong>.` });
          saveState(); renderChat();
          return;
        }
        const tid = "t_" + Date.now();
        sess.chatHistory.push({ sender: "bot", _typingId: tid, html: `<span class="text-slate-400 italic">✨ Teacher BipBo đang đọc câu của em...</span>` });
        renderChat();
        const sys = `${state.chatbotConfig.systemPrompt}\nSTAGE 3 (${state.cefrLevel}): Pinned="${item.word}" (${item.vi}). Focus ONLY on whether the student used the target vocabulary word accurately in meaning and spelling; react warmly in 2 short sentences without lecturing on grammar. Do NOT add extra unrequested example sentences; keep 2-3 short sentences.`;
        const aiRes = await callGeminiProxy([{ role: "system", content: sys }, { role: "user", content: text }]);
        sess.chatHistory = sess.chatHistory.filter(m => m._typingId !== tid);

        playTone("success");
        speakEnglish(item.word, 0.95);
        sess.awaitingNext = true;
        const xp = sess.mustRetype ? 5 : 10;
        if (!sess.mustRetype) incrementStreak();
        awardXP(xp, `s3_${item.id}`);
        const msg = aiRes ? escapeHTML(aiRes.replace(/\s*\[PASS\]\s*/gi, "")).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>") : `🌟 Câu đặt rất hay, ${escapeHTML(state.studentName)}! (+${xp} ⭐)`;
        sess.chatHistory.push({ sender: "bot", html: `${msg}${buildVocabCardHTML(3, item)}` });
        saveState(); renderHUD(); renderChat();
      }
    }

    // =========================================================================
    // 11. MODALS, CUSTOM JSON IMPORT & EVENT BINDINGS
    // =========================================================================
    let currentTourStep = 0;
    function setTourStep(step) {
      currentTourStep = Math.max(0, Math.min(3, step));
      document.querySelectorAll("[data-tour-step]").forEach(el => {
        el.classList.toggle("hidden", Number(el.dataset.tourStep) !== currentTourStep);
      });
      document.querySelectorAll("#tour-dots [data-dot]").forEach(dot => {
        const active = Number(dot.dataset.dot) === currentTourStep;
        dot.className = active
          ? "w-3 h-3 rounded-full bg-purple-600 border border-slate-800 transition"
          : "w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-400 transition";
      });
      const prevBtn = document.getElementById("btn-tour-prev");
      const skipBtn = document.getElementById("btn-tour-skip");
      const nextBtn = document.getElementById("btn-tour-next");
      if (prevBtn) prevBtn.classList.toggle("hidden", currentTourStep === 0);
      if (skipBtn) skipBtn.classList.toggle("hidden", currentTourStep === 3);
      if (nextBtn) nextBtn.classList.toggle("hidden", currentTourStep === 3);
    }

    function openLevelModal(startStep) {
      document.getElementById("inp-student-name").value = state.studentName === "Bạn nhỏ" ? "" : state.studentName;
      document.getElementById("chk-shuffle").checked = state.shuffleEnabled;
      document.getElementById("chk-start-lofi").checked = state.bgmEnabled || !state.levelChosen;
      setTourStep(typeof startStep === "number" ? startStep : (state.levelChosen ? 3 : 0));
      document.getElementById("modal-level").classList.remove("hidden");
    }

    function selectProfileAndLevel(lvl) {
      const prevLevel = state.cefrLevel;
      const n = document.getElementById("inp-student-name").value.trim();
      state.studentName = n || state.studentName || "Bạn nhỏ";
      state.cefrLevel = lvl;
      state.shuffleEnabled = document.getElementById("chk-shuffle").checked;
      state.levelChosen = true;
      const wantLofi = document.getElementById("chk-start-lofi").checked;
      document.getElementById("modal-level").classList.add("hidden");
      if (wantLofi && !state.bgmEnabled) toggleBGM(true);
      else if (!wantLofi && state.bgmEnabled) toggleBGM(false);
      if (prevLevel !== lvl) {
        delete state.stageSessions[1];
        if (!document.getElementById("view-unit").classList.contains("hidden")) {
          if (state.activeStage === 0) renderKnowledgeHub();
          else if (state.activeStage === 1) { ensureStageSession(1, true); renderChat(); }
        }
      }
      saveState("profile_update"); renderHUD();
      showToast(`👋 Xin chào ${state.studentName} — chế độ ${lvl} (${lvl === "Basic" ? "62 từ chuẩn SGK" : "24 từ mở rộng My House"})!`);
    }

    function openConfigModal() {
      document.getElementById("cfg-endpoint").value = state.chatbotConfig.endpoint || "";
      document.getElementById("cfg-model").value = state.chatbotConfig.model || "gemini-3.5-flash-lite";
      document.getElementById("cfg-prompt").value = state.chatbotConfig.systemPrompt || DEFAULT_PROMPT;
      document.getElementById("cfg-fb-project").value = state.firebaseConfig.projectId || "";
      document.getElementById("cfg-fb-key").value = state.firebaseConfig.apiKey || "";
      document.getElementById("modal-config").classList.remove("hidden");
    }

    function bindEvents() {
      document.getElementById("btn-enter-unit2").addEventListener("click", () => { playTone("click"); openUnit2(0); });
      document.getElementById("btn-back-map").addEventListener("click", () => { playTone("click"); backToMap(); });
      document.getElementById("btn-map-profile").addEventListener("click", openLevelModal);
      document.getElementById("btn-unit-profile").addEventListener("click", openLevelModal);
      document.getElementById("btn-map-guide").addEventListener("click", () => document.getElementById("modal-summary").classList.remove("hidden"));
      document.getElementById("btn-close-summary").addEventListener("click", () => document.getElementById("modal-summary").classList.add("hidden"));
      document.getElementById("btn-ok-summary").addEventListener("click", () => {
        document.getElementById("modal-summary").classList.add("hidden");
        playTone("click");
        openUnit2(0);
      });

      // Knowledge Hub (Stage 0) controls
      document.getElementById("kb-search-input")?.addEventListener("input", (e) => {
        kbSearchQuery = e.target.value || "";
        renderKnowledgeHub();
      });
      document.querySelectorAll(".kb-level-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const targetLvl = btn.dataset.kbLevel;
          if (state.cefrLevel !== targetLvl) {
            state.cefrLevel = targetLvl;
            delete state.stageSessions[1];
            kbActiveCategory = "all";
            saveState("kb_level_switch");
            renderHUD();
            renderKnowledgeHub();
            playTone("click");
            showToast(`📚 Đã chuyển sang chế độ ${targetLvl} (${targetLvl === "Basic" ? "62 từ chuẩn SGK" : "24 từ mở rộng"})`);
          }
        });
      });
      const goStage1 = () => { playTone("success"); switchStagePreserve(1); };
      document.getElementById("btn-kb-start-stage1-top")?.addEventListener("click", goStage1);
      document.getElementById("btn-kb-start-stage1-bottom")?.addEventListener("click", goStage1);

      document.getElementById("btn-exit-tutor-mode").addEventListener("click", () => {
        const s = getSession(); if (s) { s.tutorMode = false; saveState(); renderHUD(); renderChat(); }
      });

      document.getElementById("btn-bgm-map").addEventListener("click", () => toggleBGM());
      document.getElementById("btn-bgm-unit").addEventListener("click", () => toggleBGM());
      document.getElementById("btn-sound").addEventListener("click", () => {
        state.soundEnabled = !state.soundEnabled; saveState(); renderHUD();
        showToast(state.soundEnabled ? "🔊 Đã bật âm thanh" : "🔇 Đã tắt âm thanh");
      });

      document.getElementById("btn-replay-stage").addEventListener("click", () => {
        playTone("hint");
        ensureStageSession(state.activeStage, true);
        renderHUD(); renderChat();
        showToast("🎲 Đã tạo bộ 10 câu hỏi mới cho chặng này!");
      });

      document.querySelectorAll(".stage-tab").forEach(tab => {
        tab.addEventListener("click", () => { playTone("click"); switchStagePreserve(Number(tab.dataset.stage)); });
      });

      document.querySelectorAll("[data-pick-level]").forEach(btn => btn.addEventListener("click", () => { playTone("success"); selectProfileAndLevel(btn.dataset.pickLevel); }));
      document.getElementById("btn-close-level-modal").addEventListener("click", () => { state.levelChosen = true; saveState(); document.getElementById("modal-level").classList.add("hidden"); });
      document.getElementById("btn-tour-prev").addEventListener("click", () => { playTone("click"); setTourStep(currentTourStep - 1); });
      document.getElementById("btn-tour-next").addEventListener("click", () => { playTone("click"); setTourStep(currentTourStep + 1); });
      document.getElementById("btn-tour-skip").addEventListener("click", () => { playTone("click"); setTourStep(3); });

      document.getElementById("chat-form").addEventListener("submit", handleChatSubmit);

      // Secret Teacher Config + Custom >100-Question JSON Importer (Ctrl + Shift + B)
      document.addEventListener("keydown", e => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "b") { e.preventDefault(); openConfigModal(); } });
      document.getElementById("btn-close-config").addEventListener("click", () => document.getElementById("modal-config").classList.add("hidden"));
      document.getElementById("btn-cancel-config").addEventListener("click", () => document.getElementById("modal-config").classList.add("hidden"));
      document.getElementById("btn-save-config").addEventListener("click", () => {
        state.chatbotConfig.endpoint = document.getElementById("cfg-endpoint").value.trim();
        state.chatbotConfig.model = document.getElementById("cfg-model").value.trim() || "gemini-3.5-flash-lite";
        state.chatbotConfig.systemPrompt = document.getElementById("cfg-prompt").value.trim() || DEFAULT_PROMPT;
        state.firebaseConfig.projectId = document.getElementById("cfg-fb-project").value.trim();
        state.firebaseConfig.apiKey = document.getElementById("cfg-fb-key").value.trim();
        saveState("config_saved");
        document.getElementById("modal-config").classList.add("hidden");
        showToast("✅ Đã lưu cấu hình!");
      });

      document.getElementById("inp-import-json").addEventListener("change", (ev) => {
        const f = ev.target.files[0]; if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (Array.isArray(parsed.stage1)) UNIT2_POOL.stage1 = parsed.stage1;
            if (Array.isArray(parsed.stage2)) UNIT2_POOL.stage2 = parsed.stage2;
            if (Array.isArray(parsed.stage3)) UNIT2_POOL.stage3 = parsed.stage3;
            const total = UNIT2_POOL.stage1.length + UNIT2_POOL.stage2.length + UNIT2_POOL.stage3.length;
            document.getElementById("import-json-status").textContent = `✅ Đã nạp thành công ${total} câu hỏi từ file JSON!`;
            showToast(`📂 Đã nạp ${total} câu hỏi mới!`);
          } catch (err) {
            document.getElementById("import-json-status").textContent = "❌ File JSON không hợp lệ!";
          }
        };
        reader.readAsText(f);
      });

      document.getElementById("btn-reset-progress").addEventListener("click", () => document.getElementById("modal-reset").classList.remove("hidden"));
      document.getElementById("btn-reset-cancel").addEventListener("click", () => document.getElementById("modal-reset").classList.add("hidden"));
      document.getElementById("btn-reset-confirm").addEventListener("click", () => {
        state.xp = 0; state.streak = 0; state.bestStreak = 0;
        state.progress = { s1: false, s2: false, s3: false };
        state.stageSessions = {};
        saveState("reset_progress");
        document.getElementById("modal-reset").classList.add("hidden");
        renderHUD(); renderIslandMap();
        showToast("🔄 Đã làm mới toàn bộ tiến độ!");
      });
    }

    window.addEventListener("DOMContentLoaded", () => {
      loadState();
      if (state.activeStage === 4 || state.activeStage < 0 || state.activeStage > 3) state.activeStage = 0;
      bindEvents();
      renderHUD();
      renderIslandMap();
      if (!state.levelChosen) openLevelModal();
      if (window.lucide) lucide.createIcons();
    });
