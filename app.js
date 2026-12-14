// Utilise les constantes globales définies dans data.js (compatible file:// et hébergement statique)

const STORAGE_KEY = "junia_isen_m1_2026_2027_v1";

const DEFAULT_STATE = {
  domainId: "data_ia",
  includeOption: false,
  activeTab: "s7",
  ouvertureChoices: {}, // e.g. { "data_ia.s7": 0, "data_ia.s8": 0 }
  grades: {},           // e.g. { "ia_base.ef": 14.5 }
  customEvalCoeffs: {},    // legacy: { "ia_base.ef": 60 }
  customModuleEvals: {},   // e.g. { "ia_base": [{ id: "ef", label: "Épreuve Finale", pct: 70 }, { id: "tp_1", label: "TP 1", pct: 30 }] }
  customModuleWeights: {}, // e.g. { "compta": 40 } (in %)
  stageValidated: false
};

const CUSTOM_EVAL_TYPES = [
  { type: "tp", label: "TP" },
  { type: "cc", label: "CC" },
  { type: "partiel", label: "Partiel" },
  { type: "projet", label: "Projet" }
];

let state = loadState();
let saveTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = { ...structuredClone(DEFAULT_STATE), ...parsed };
    if (!DOMAINS[merged.domainId]) merged.domainId = DEFAULT_STATE.domainId;
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  const indicator = document.getElementById("save-indicator");
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (indicator) {
      indicator.textContent = "Sauvegarde…";
      indicator.classList.add("saving");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        indicator.textContent = "Sauvegardé ✓";
        indicator.classList.remove("saving");
      }, 250);
    }
  } catch {
    if (indicator) {
      indicator.textContent = "Sauvegarde bloquée";
      indicator.classList.add("saving");
    }
  }
}

// DOM Elements
const selectDomain = document.getElementById("select-domain");
const checkOption = document.getElementById("check-option");
const tabContent = document.getElementById("tab-content");

const s7AvgEl = document.getElementById("s7-avg");
const s7EctsEl = document.getElementById("s7-ects");
const s7StatusEl = document.getElementById("s7-status");
const s8AvgEl = document.getElementById("s8-avg");
const s8EctsEl = document.getElementById("s8-ects");
const s8StatusEl = document.getElementById("s8-status");
const yearAvgEl = document.getElementById("year-avg");
const yearEctsEl = document.getElementById("year-ects");
const yearStatusEl = document.getElementById("year-status");

function getDisplayUEName(ue) {
  if (ue.modules.length === 1 && (ue.name.startsWith("Module de ") || ue.name.startsWith("Ouverture "))) {
    return ue.modules[0].name;
  }
  return ue.name;
}

function getDisplayUETypeTag(ue) {
  if (ue.modules.length === 1) {
    if (ue.name.startsWith("Ouverture ")) return "Ouverture · ";
    if (ue.name.startsWith("Module de ")) return "Base domaine · ";
  }
  return "";
}

function initSelectors() {
  selectDomain.innerHTML = "";

  Object.values(DOMAINS).forEach((dom) => {
    const opt = document.createElement("option");
    opt.value = dom.id;
    opt.textContent = dom.name;
    selectDomain.appendChild(opt);
  });

  if (!DOMAINS[state.domainId]) state.domainId = DEFAULT_STATE.domainId;
  selectDomain.value = state.domainId;
  checkOption.checked = state.includeOption;
}

function getSemesterUEs(semester) {
  const dom = DOMAINS[state.domainId];
  const common = semester === "s7" ? COMMON_S7 : COMMON_S8;
  const allOuverture = semester === "s7" ? OUVERTURE_S7 : OUVERTURE_S8;
  const eligibleOuverture = allOuverture.filter(
    (ue) => !ue.excludedDomains || !ue.excludedDomains.includes(dom.id)
  );

  const ues = [...dom[semester].base];

  const choiceKey = `${dom.id}.${semester}`;
  const rawIdx = state.ouvertureChoices?.[choiceKey] ?? 0;
  const idx = rawIdx >= 0 && rawIdx < eligibleOuverture.length ? rawIdx : 0;
  ues.push({
    ...eligibleOuverture[idx],
    _choiceList: eligibleOuverture,
    _choiceKey: choiceKey,
    _choiceIndex: idx
  });

  ues.push(...common);
  return ues;
}

function getEvalPct(mod, evalKey, defaultPct) {
  const custom = state.customEvalCoeffs?.[`${mod.id}.${evalKey}`];
  return custom !== undefined && custom !== null && !Number.isNaN(Number(custom))
    ? Number(custom)
    : defaultPct;
}

function getModuleWeight(mod) {
  const customPct = state.customModuleWeights?.[mod.id];
  return customPct !== undefined && customPct !== null && !Number.isNaN(Number(customPct))
    ? Number(customPct) / 100
    : mod.weight;
}

function getDefaultModuleEvals(mod) {
  return Object.entries(mod.evals).map(([evalKey, defaultPct]) => ({
    id: evalKey,
    label: EVALUATION_LABELS[evalKey] || evalKey,
    pct: getEvalPct(mod, evalKey, defaultPct),
    defaultPct
  }));
}

function getModuleEvals(mod) {
  const custom = state.customModuleEvals?.[mod.id];
  if (Array.isArray(custom)) {
    return custom.map((item) => ({
      id: item.id,
      label: item.label,
      pct: Number(item.pct) || 0,
      defaultPct: mod.evals[item.id]
    }));
  }
  return getDefaultModuleEvals(mod);
}

function isModuleEvalsCustomized(mod) {
  if (Array.isArray(state.customModuleEvals?.[mod.id])) return true;
  return Object.keys(mod.evals).some((k) => state.customEvalCoeffs?.[`${mod.id}.${k}`] !== undefined);
}

function ensureCustomModuleEvals(mod) {
  if (!state.customModuleEvals) state.customModuleEvals = {};
  if (!Array.isArray(state.customModuleEvals[mod.id])) {
    state.customModuleEvals[mod.id] = getDefaultModuleEvals(mod).map(({ id, label, pct }) => ({
      id,
      label,
      pct
    }));
  }
  return state.customModuleEvals[mod.id];
}

function nextCustomEvalItem(existingList, type, pct) {
  const typeDef = CUSTOM_EVAL_TYPES.find((t) => t.type === type) || CUSTOM_EVAL_TYPES[0];
  const usedIds = new Set(existingList.map((e) => e.id));
  const usedLabels = new Set(existingList.map((e) => e.label.toLowerCase()));

  let n = 1;
  while (
    usedIds.has(`${typeDef.type}_${n}`) ||
    usedIds.has(`${typeDef.type}${n}`) ||
    usedLabels.has(`${typeDef.label.toLowerCase()} ${n}`) ||
    usedLabels.has(`${typeDef.label.toLowerCase()}${n}`)
  ) {
    n++;
  }
  const hasAnyOfType = existingList.some(
    (e) =>
      e.id.startsWith(typeDef.type) ||
      e.label.toLowerCase().startsWith(typeDef.label.toLowerCase())
  );
  const label = !hasAnyOfType && (typeDef.type === "partiel" || typeDef.type === "projet")
    ? typeDef.label
    : `${typeDef.label} ${n}`;
  return { id: `${typeDef.type}_${n}`, label, pct };
}

function computeModuleStats(mod) {
  if (mod.isPassFail) return { avg: null, isComplete: false, filledPct: 0, totalPct: 0, isInvalidTotal: false };
  const evalsList = getModuleEvals(mod);
  if (evalsList.length === 0) {
    return { avg: null, isComplete: false, filledPct: 0, totalPct: 0, isInvalidTotal: true };
  }

  let weightedSum = 0;
  let filledPct = 0;
  let totalPct = 0;

  for (const ev of evalsList) {
    const pct = ev.pct;
    totalPct += pct;
    const val = state.grades[`${mod.id}.${ev.id}`];
    if (val !== undefined && val !== null && val !== "" && !Number.isNaN(Number(val))) {
      weightedSum += Number(val) * pct;
      filledPct += pct;
    }
  }

  const isInvalidTotal = Math.abs(totalPct - 100) > 1e-6;
  if (isInvalidTotal) {
    return { avg: null, isComplete: false, filledPct, totalPct, isInvalidTotal: true };
  }

  return {
    avg: filledPct > 0 ? weightedSum / filledPct : null,
    isComplete: filledPct > 0 && Math.abs(filledPct - 100) < 1e-6,
    filledPct,
    totalPct,
    isInvalidTotal: false
  };
}

function computeUEStats(ue) {
  if (ue.isPassFail) {
    return {
      avg: null,
      isComplete: state.stageValidated,
      isPassFail: true,
      validated: state.stageValidated,
      ectsEarned: state.stageValidated ? ue.ects : 0,
      status: state.stageValidated ? "pass" : "pending",
      minRequired: null,
      filledWeight: state.stageValidated ? 1 : 0,
      totalWeight: 1
    };
  }

  const activeModules = ue.modules.filter((m) => !m.isOptional || state.includeOption);
  let filledWeightedSum = 0;
  let filledWeight = 0;
  let totalWeight = 0;
  let hasInvalidTotal = false;

  for (const mod of activeModules) {
    const modWeight = getModuleWeight(mod);
    totalWeight += modWeight;
    const evalsList = getModuleEvals(mod);
    const modTotalPct = evalsList.reduce((acc, ev) => acc + ev.pct, 0);
    if (Math.abs(modTotalPct - 100) > 1e-6) {
      hasInvalidTotal = true;
      continue;
    }
    if (modWeight === 0) continue;

    for (const ev of evalsList) {
      const evalWeightInUE = modWeight * (ev.pct / 100);
      const val = state.grades[`${mod.id}.${ev.id}`];
      if (val !== undefined && val !== null && val !== "" && !Number.isNaN(Number(val))) {
        filledWeightedSum += Number(val) * evalWeightInUE;
        filledWeight += evalWeightInUE;
      }
    }
  }

  if (hasInvalidTotal) {
    return {
      avg: null,
      isComplete: false,
      isPassFail: false,
      validated: false,
      ectsEarned: 0,
      status: "invalid",
      minRequired: null,
      filledWeight: 0,
      totalWeight
    };
  }

  if (filledWeight === 0) {
    return {
      avg: null,
      isComplete: false,
      isPassFail: false,
      validated: false,
      ectsEarned: 0,
      status: "pending",
      minRequired: 10,
      filledWeight: 0,
      totalWeight
    };
  }

  const avg = filledWeightedSum / filledWeight;
  const remainingWeight = totalWeight - filledWeight;
  const isComplete = remainingWeight < 1e-6;

  if (isComplete) {
    const validated = avg >= 10;
    return {
      avg,
      isComplete: true,
      isPassFail: false,
      validated,
      ectsEarned: validated ? ue.ects : 0,
      status: validated ? "pass" : "fail",
      minRequired: null,
      filledWeight,
      totalWeight
    };
  }

  const minRequired = (10 * totalWeight - filledWeightedSum) / remainingWeight;
  const status = minRequired > 20 ? "fail" : "provisoire";

  return {
    avg,
    isComplete: false,
    isPassFail: false,
    validated: false,
    ectsEarned: 0,
    status,
    minRequired,
    filledWeight,
    totalWeight
  };
}

function computeSemesterStats(semester) {
  const ues = getSemesterUEs(semester);
  let totalEcts = 0;
  let ectsEarned = 0;
  let gradedEcts = 0;
  let gradedWeightedSum = 0;
  let rattrapages = [];
  let pendingCount = 0;
  let incompleteCount = 0;

  for (const ue of ues) {
    totalEcts += ue.ects;
    const res = computeUEStats(ue);
    ectsEarned += res.ectsEarned;

    if (res.isPassFail) {
      if (!res.validated) {
        pendingCount++;
        incompleteCount++;
      }
      continue;
    }

    if (res.avg !== null) {
      gradedWeightedSum += res.avg * ue.ects;
      gradedEcts += ue.ects;
      if (res.status === "fail") {
        rattrapages.push({ ue, avg: res.avg, minRequired: res.minRequired, isComplete: res.isComplete });
      }
      if (!res.isComplete) {
        incompleteCount++;
      }
    } else {
      pendingCount++;
      incompleteCount++;
    }
  }

  return {
    ues,
    totalEcts,
    ectsEarned,
    gradedEcts,
    gradedWeightedSum,
    avg: gradedEcts > 0 ? gradedWeightedSum / gradedEcts : null,
    rattrapages,
    pendingCount,
    incompleteCount,
    isComplete: incompleteCount === 0
  };
}

function formatNote(val, withSuffix = true) {
  if (val === null || val === undefined) return withSuffix ? "— / 20" : "—";
  const str = val.toFixed(2).replace(".", ",");
  return withSuffix ? `${str} / 20` : str;
}

function updateSummaryDashboard() {
  const s7 = computeSemesterStats("s7");
  const s8 = computeSemesterStats("s8");

  // S7
  s7AvgEl.textContent = formatNote(s7.avg);
  s7EctsEl.textContent = `${s7.ectsEarned} / ${s7.totalEcts} ECTS`;
  applyStatusDisplay(s7StatusEl, s7);

  // S8
  s8AvgEl.textContent = formatNote(s8.avg);
  s8EctsEl.textContent = `${s8.ectsEarned} / ${s8.totalEcts} ECTS`;
  applyStatusDisplay(s8StatusEl, s8);

  // Year
  const totalGradedEcts = s7.gradedEcts + s8.gradedEcts;
  const yearAvg =
    totalGradedEcts > 0
      ? (s7.gradedWeightedSum + s8.gradedWeightedSum) / totalGradedEcts
      : null;
  const yearEctsEarned = s7.ectsEarned + s8.ectsEarned;
  const yearTotalEcts = s7.totalEcts + s8.totalEcts;
  const totalRattrapages = s7.rattrapages.length + s8.rattrapages.length;
  const allComplete = s7.isComplete && s8.isComplete;

  yearAvgEl.textContent = formatNote(yearAvg);
  yearEctsEl.textContent = `${yearEctsEarned} / ${yearTotalEcts} ECTS`;

  yearStatusEl.className = "summary-status";
  if (totalRattrapages > 0) {
    yearStatusEl.classList.add("status-warn");
    yearStatusEl.textContent = `${totalRattrapages} UE en rattrapage / impossible`;
  } else if (allComplete && yearEctsEarned === yearTotalEcts) {
    yearStatusEl.classList.add("status-ok");
    yearStatusEl.textContent = "Année M1 validée (60/60 ECTS) ✓";
  } else if (yearAvg !== null) {
    yearStatusEl.textContent = "Moyenne provisoire (saisie en cours)";
  } else {
    yearStatusEl.textContent = "En attente de notes";
  }
}

function applyStatusDisplay(el, semStats) {
  el.className = "summary-status";
  if (semStats.rattrapages.length > 0) {
    el.classList.add("status-warn");
    el.textContent = `${semStats.rattrapages.length} UE à rattraper`;
  } else if (semStats.isComplete) {
    el.classList.add("status-ok");
    el.textContent = "Semestre validé ✓";
  } else if (semStats.avg !== null) {
    el.textContent = `Provisoire · ${semStats.incompleteCount} UE incomplète(s)`;
  } else {
    el.textContent = "Saisissez vos notes";
  }
}

function renderActiveTab() {
  if (state.activeTab === "recap") {
    renderRecap();
  } else {
    renderSemester(state.activeTab);
  }
  updateSummaryDashboard();
}

function createEditableCoef({ currentVal, originalVal, onChange, onReset }) {
  const wrap = document.createElement("span");
  wrap.className = "coef-wrap";
  const isModified = Math.abs(currentVal - originalVal) > 1e-6;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `coef-btn${isModified ? " coef-modified" : ""}`;
  btn.title = isModified
    ? `Coefficient modifié (original : ${originalVal}%). Cliquer pour modifier`
    : "Cliquer pour modifier ce coefficient";
  btn.textContent = `${currentVal}% ✎`;

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const inp = document.createElement("input");
    inp.type = "number";
    inp.className = "coef-input";
    inp.min = "0";
    inp.max = "200";
    inp.step = "1";
    inp.value = currentVal;

    let done = false;
    const commit = () => {
      if (done) return;
      done = true;
      const num = Number(inp.value);
      if (!Number.isNaN(num) && num >= 0) {
        onChange(num);
      } else {
        onChange(currentVal);
      }
    };

    inp.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        commit();
      } else if (ev.key === "Escape") {
        done = true;
        onChange(currentVal);
      }
    });
    inp.addEventListener("blur", commit);

    wrap.innerHTML = "";
    wrap.appendChild(inp);
    inp.focus();
    inp.select();
  });

  wrap.appendChild(btn);

  if (isModified) {
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "coef-reset-btn";
    resetBtn.title = `Rétablir le coefficient original (${originalVal}%)`;
    resetBtn.textContent = "↺";
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onReset();
    });
    wrap.appendChild(resetBtn);
  }

  return wrap;
}

function renderSemester(semester) {
  const ues = getSemesterUEs(semester);
  tabContent.innerHTML = "";

  ues.forEach((ue) => {
    const ueCard = document.createElement("article");
    ueCard.className = "ue-card";
    ueCard.dataset.ueId = ue.id;

    const stats = computeUEStats(ue);
    if (stats.status === "pass") ueCard.classList.add("ue-pass");
    if (stats.status === "fail" || stats.status === "invalid") ueCard.classList.add("ue-fail");

    // Header
    const header = document.createElement("div");
    header.className = "ue-header";

    const titleBlock = document.createElement("div");
    titleBlock.className = "ue-title-block";
    const displayName = getDisplayUEName(ue);
    const typeTag = getDisplayUETypeTag(ue);
    titleBlock.innerHTML = `
      <span class="ue-code">${ue.code}</span>
      <span class="ue-name">${displayName}</span>
      <span class="ue-meta">${typeTag}${ue.ects} ECTS · ${ue.hours}h</span>
    `;

    const resultBlock = document.createElement("div");
    resultBlock.className = "ue-result";
    resultBlock.innerHTML = renderUEResultHTML(stats);

    header.appendChild(titleBlock);
    header.appendChild(resultBlock);
    ueCard.appendChild(header);

    // Min required banner (created dynamically, updated in-place)
    const minBanner = document.createElement("div");
    minBanner.className = "ue-min-banner";
    updateMinBanner(minBanner, stats);
    ueCard.appendChild(minBanner);

    // Choice selector for UE 5 Ouverture
    if (ue._choiceList) {
      const choiceBar = document.createElement("div");
      choiceBar.className = "ue-choice-bar";
      const label = document.createElement("strong");
      label.textContent = "Module d'ouverture au choix :";
      const sel = document.createElement("select");
      ue._choiceList.forEach((choiceUe, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.textContent = choiceUe.modules[0].name;
        if (idx === ue._choiceIndex) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", (e) => {
        if (!state.ouvertureChoices) state.ouvertureChoices = {};
        state.ouvertureChoices[ue._choiceKey] = Number(e.target.value);
        saveState();
        renderActiveTab();
      });
      choiceBar.appendChild(label);
      choiceBar.appendChild(sel);
      ueCard.appendChild(choiceBar);
    }

    // Body: Stage pass/fail OR Modules list
    if (ue.isPassFail) {
      const stageRow = document.createElement("div");
      stageRow.className = "stage-row";
      stageRow.innerHTML = `
        <div>
          <div class="module-name">${ue.modules[0].name}</div>
          <div class="module-sub">${ue.noteText}</div>
        </div>
        <label class="checkbox-label">
          <input type="checkbox" id="check-stage" ${state.stageValidated ? "checked" : ""} />
          <span><strong>Stage validé</strong> (attribue les ${ue.ects} ECTS)</span>
        </label>
      `;
      stageRow.querySelector("#check-stage").addEventListener("change", (e) => {
        state.stageValidated = e.target.checked;
        saveState();
        refreshUECardHeader(ueCard, ue);
        updateSummaryDashboard();
      });
      ueCard.appendChild(stageRow);
    } else {
      const modList = document.createElement("div");
      modList.className = "modules-list";

      const visibleModules = ue.modules.filter((m) => !m.isOptional || state.includeOption);
      visibleModules.forEach((mod) => {
        const modRow = document.createElement("div");
        modRow.className = "module-row";

        const modInfo = document.createElement("div");
        modInfo.className = "module-info";
        const modNameDiv = document.createElement("div");
        modNameDiv.className = "module-name";
        modNameDiv.textContent = mod.name;

        const modSubDiv = document.createElement("div");
        modSubDiv.className = "module-sub";

        const modAvgEl = document.createElement("div");
        modAvgEl.className = "module-avg";
        modAvgEl.textContent = formatModuleAvgText(computeModuleStats(mod));

        const renderModSub = () => {
          modSubDiv.innerHTML = "";
          if (ue.modules.length > 1 || mod.isOptional) {
            const prefix = document.createElement("span");
            prefix.textContent = mod.isOptional ? "Bonus/Option · Poids " : "Poids dans l'UE : ";
            modSubDiv.appendChild(prefix);

            const origPct = Math.round(mod.weight * 100);
            const curPct = Math.round(getModuleWeight(mod) * 100);
            modSubDiv.appendChild(
              createEditableCoef({
                currentVal: curPct,
                originalVal: origPct,
                onChange: (newVal) => {
                  if (!state.customModuleWeights) state.customModuleWeights = {};
                  if (newVal === origPct) delete state.customModuleWeights[mod.id];
                  else state.customModuleWeights[mod.id] = newVal;
                  saveState();
                  renderModSub();
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                },
                onReset: () => {
                  if (state.customModuleWeights) delete state.customModuleWeights[mod.id];
                  saveState();
                  renderModSub();
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                }
              })
            );
            if (mod.hours) {
              const hSpan = document.createElement("span");
              hSpan.textContent = ` · ${mod.hours}h`;
              modSubDiv.appendChild(hSpan);
            }
          } else {
            modSubDiv.textContent = `Poids dans l'UE : 100%${mod.hours ? ` · ${mod.hours}h` : ""}`;
          }
        };
        renderModSub();

        modInfo.appendChild(modNameDiv);
        modInfo.appendChild(modSubDiv);

        const evalsCol = document.createElement("div");
        evalsCol.className = "evals-col";

        const evalsGrid = document.createElement("div");
        evalsGrid.className = "evals-grid";

        const evalWarnEl = document.createElement("div");
        evalWarnEl.className = "eval-total-warn";

        const evalActions = document.createElement("div");
        evalActions.className = "eval-actions";

        let addFormOpen = false;

        const updateModuleValidationUI = () => {
          const mStats = computeModuleStats(mod);
          modAvgEl.textContent = formatModuleAvgText(mStats);
          modAvgEl.classList.toggle("module-avg-invalid", mStats.isInvalidTotal);
          modRow.classList.toggle("module-invalid-total", mStats.isInvalidTotal);

          if (mStats.isInvalidTotal) {
            evalWarnEl.hidden = false;
            const rounded = Math.round(mStats.totalPct * 100) / 100;
            const diff = Math.round(Math.abs(100 - mStats.totalPct) * 100) / 100;
            evalWarnEl.textContent =
              mStats.totalPct < 100
                ? `⚠ Total des coefficients : ${rounded}% (il manque ${diff}% pour atteindre 100%)`
                : `⚠ Total des coefficients : ${rounded}% (dépasse 100% de ${diff}%)`;
          } else {
            evalWarnEl.hidden = true;
            evalWarnEl.textContent = "";
          }
        };

        const renderModuleEvals = () => {
          evalsGrid.innerHTML = "";
          evalActions.innerHTML = "";

          const evalsList = getModuleEvals(mod);

          evalsList.forEach((ev, idx) => {
            const item = document.createElement("div");
            item.className = "eval-item";
            const inputId = `inp_${ue.id}_${mod.id}_${ev.id}`;
            const storedVal = state.grades[`${mod.id}.${ev.id}`] ?? "";

            const lbl = document.createElement("label");
            lbl.setAttribute("for", inputId);

            const nameSpan = document.createElement("span");
            nameSpan.textContent = `${ev.label} `;
            lbl.appendChild(nameSpan);

            const origPct = ev.defaultPct !== undefined ? ev.defaultPct : ev.pct;
            lbl.appendChild(
              createEditableCoef({
                currentVal: ev.pct,
                originalVal: origPct,
                onChange: (newVal) => {
                  const list = ensureCustomModuleEvals(mod);
                  if (list[idx]) list[idx].pct = newVal;
                  saveState();
                  renderModuleEvals();
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                },
                onReset: () => {
                  const list = ensureCustomModuleEvals(mod);
                  if (list[idx] && ev.defaultPct !== undefined) list[idx].pct = ev.defaultPct;
                  saveState();
                  renderModuleEvals();
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                }
              })
            );

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "eval-delete-btn";
            delBtn.title = `Supprimer l'épreuve « ${ev.label} »`;
            delBtn.setAttribute("aria-label", `Supprimer ${ev.label}`);
            delBtn.textContent = "×";
            delBtn.addEventListener("click", (e) => {
              e.preventDefault();
              e.stopPropagation();
              const list = ensureCustomModuleEvals(mod);
              list.splice(idx, 1);
              delete state.grades[`${mod.id}.${ev.id}`];
              if (state.customEvalCoeffs) delete state.customEvalCoeffs[`${mod.id}.${ev.id}`];
              saveState();
              renderModuleEvals();
              refreshUECardHeader(ueCard, ue);
              updateSummaryDashboard();
            });
            lbl.appendChild(delBtn);

            const wrap = document.createElement("div");
            wrap.className = "eval-input-wrap";

            const inp = document.createElement("input");
            inp.id = inputId;
            inp.type = "number";
            inp.min = "0";
            inp.max = "20";
            inp.step = "0.25";
            inp.placeholder = "0–20";
            inp.value = storedVal;

            inp.addEventListener("input", (e) => {
              const raw = e.target.value;
              if (raw === "") {
                delete state.grades[`${mod.id}.${ev.id}`];
              } else {
                let num = Number(raw);
                if (num < 0) num = 0;
                if (num > 20) num = 20;
                state.grades[`${mod.id}.${ev.id}`] = num;
              }
              saveState();
              updateModuleValidationUI();
              refreshUECardHeader(ueCard, ue);
              updateSummaryDashboard();
            });

            const suffix = document.createElement("span");
            suffix.textContent = "/20";

            wrap.appendChild(inp);
            wrap.appendChild(suffix);
            item.appendChild(lbl);
            item.appendChild(wrap);
            evalsGrid.appendChild(item);
          });

          if (!addFormOpen) {
            const addBtn = document.createElement("button");
            addBtn.type = "button";
            addBtn.className = "eval-add-btn";
            addBtn.textContent = "+ Ajouter une épreuve";
            addBtn.addEventListener("click", () => {
              addFormOpen = true;
              renderModuleEvals();
            });
            evalActions.appendChild(addBtn);
          } else {
            const currentSum = evalsList.reduce((acc, ev) => acc + ev.pct, 0);
            const suggestedPct = currentSum < 100 ? Math.round((100 - currentSum) * 100) / 100 : 20;

            const form = document.createElement("div");
            form.className = "eval-add-form";

            const sel = document.createElement("select");
            sel.className = "eval-add-select";
            CUSTOM_EVAL_TYPES.forEach((t) => {
              const opt = document.createElement("option");
              opt.value = t.type;
              opt.textContent = t.label;
              sel.appendChild(opt);
            });

            const pctInp = document.createElement("input");
            pctInp.type = "number";
            pctInp.className = "eval-add-pct";
            pctInp.min = "1";
            pctInp.max = "100";
            pctInp.step = "1";
            pctInp.value = suggestedPct;
            pctInp.title = "Pourcentage dans le module";

            const pctUnit = document.createElement("span");
            pctUnit.className = "eval-add-unit";
            pctUnit.textContent = "%";

            const confirmBtn = document.createElement("button");
            confirmBtn.type = "button";
            confirmBtn.className = "eval-add-confirm";
            confirmBtn.textContent = "Ajouter";

            const cancelBtn = document.createElement("button");
            cancelBtn.type = "button";
            cancelBtn.className = "eval-add-cancel";
            cancelBtn.textContent = "Annuler";

            const doAdd = () => {
              const pctVal = Number(pctInp.value);
              if (Number.isNaN(pctVal) || pctVal <= 0 || pctVal > 100) {
                pctInp.focus();
                return;
              }
              const list = ensureCustomModuleEvals(mod);
              list.push(nextCustomEvalItem(list, sel.value, pctVal));
              addFormOpen = false;
              saveState();
              renderModuleEvals();
              refreshUECardHeader(ueCard, ue);
              updateSummaryDashboard();
            };

            confirmBtn.addEventListener("click", doAdd);
            pctInp.addEventListener("keydown", (ev) => {
              if (ev.key === "Enter") {
                ev.preventDefault();
                doAdd();
              } else if (ev.key === "Escape") {
                addFormOpen = false;
                renderModuleEvals();
              }
            });
            cancelBtn.addEventListener("click", () => {
              addFormOpen = false;
              renderModuleEvals();
            });

            form.appendChild(sel);
            form.appendChild(pctInp);
            form.appendChild(pctUnit);
            form.appendChild(confirmBtn);
            form.appendChild(cancelBtn);
            evalActions.appendChild(form);
          }

          if (isModuleEvalsCustomized(mod)) {
            const resetEvalsBtn = document.createElement("button");
            resetEvalsBtn.type = "button";
            resetEvalsBtn.className = "eval-reset-all-btn";
            resetEvalsBtn.title = "Rétablir les épreuves par défaut de ce module";
            resetEvalsBtn.textContent = "↺ Épreuves par défaut";
            resetEvalsBtn.addEventListener("click", () => {
              if (state.customModuleEvals) delete state.customModuleEvals[mod.id];
              if (state.customEvalCoeffs) {
                Object.keys(state.customEvalCoeffs).forEach((k) => {
                  if (k.startsWith(`${mod.id}.`)) delete state.customEvalCoeffs[k];
                });
              }
              addFormOpen = false;
              saveState();
              renderModuleEvals();
              refreshUECardHeader(ueCard, ue);
              updateSummaryDashboard();
            });
            evalActions.appendChild(resetEvalsBtn);
          }

          updateModuleValidationUI();
        };

        renderModuleEvals();

        evalsCol.appendChild(evalsGrid);
        evalsCol.appendChild(evalWarnEl);
        evalsCol.appendChild(evalActions);

        modRow.appendChild(modInfo);
        modRow.appendChild(evalsCol);
        modRow.appendChild(modAvgEl);
        modList.appendChild(modRow);
      });

      ueCard.appendChild(modList);
    }

    tabContent.appendChild(ueCard);
  });
}

function formatModuleAvgText(modStats) {
  if (modStats.isInvalidTotal) return "Total ≠ 100%";
  if (modStats.avg === null) return "— / 20";
  if (modStats.isComplete) return formatNote(modStats.avg);
  return `${formatNote(modStats.avg)} (${modStats.filledPct}%)`;
}

function updateMinBanner(bannerEl, stats) {
  bannerEl.className = "ue-min-banner";
  if (stats.status === "invalid") {
    bannerEl.hidden = false;
    bannerEl.classList.add("min-impossible");
    bannerEl.innerHTML = `
      <span>⚠ Pondération invalide</span>
      <span>La somme des coefficients d'épreuves de chaque module doit être exactement égale à <strong>100%</strong>.</span>
    `;
    return;
  }
  if (stats.isPassFail || stats.isComplete || stats.avg === null) {
    bannerEl.hidden = true;
    return;
  }

  bannerEl.hidden = false;
  const pctDone = Math.round((stats.filledWeight / stats.totalWeight) * 100);

  if (stats.minRequired <= 0) {
    bannerEl.classList.add("min-ok");
    bannerEl.innerHTML = `
      <span>Saisi : ${pctDone}% de l'UE</span>
      <span>Objectif 10/20 : <strong>Déjà validable</strong> (0,00 / 20 min. requis sur le reste)</span>
    `;
  } else if (stats.minRequired > 20) {
    bannerEl.classList.add("min-impossible");
    bannerEl.innerHTML = `
      <span>Saisi : ${pctDone}% de l'UE</span>
      <span>Objectif 10/20 : <strong>Impossible</strong> (${formatNote(stats.minRequired, false)} / 20 requis sur le reste)</span>
    `;
  } else {
    bannerEl.innerHTML = `
      <span>Saisi : ${pctDone}% de l'UE</span>
      <span>Note minimale sur les notes manquantes pour valider (10/20) : <strong>${formatNote(stats.minRequired)}</strong></span>
    `;
  }
}

function renderUEResultHTML(stats) {
  if (stats.isPassFail) {
    const badge = stats.validated
      ? `<span class="badge badge-ok">Validé ✓</span>`
      : `<span class="badge badge-pending">Non validé</span>`;
    return `${badge}`;
  }

  let badgeHTML = `<span class="badge badge-pending">Aucune note</span>`;
  if (stats.status === "invalid") {
    badgeHTML = `<span class="badge badge-warn">Coeff. ≠ 100% ⚠</span>`;
  } else if (stats.status === "pass") {
    badgeHTML = `<span class="badge badge-ok">Validée ✓</span>`;
  } else if (stats.status === "fail") {
    badgeHTML = stats.isComplete
      ? `<span class="badge badge-warn">Rattrapage ⚠</span>`
      : `<span class="badge badge-warn">Rattrapage inévitable ⚠</span>`;
  } else if (stats.status === "provisoire") {
    badgeHTML = `<span class="badge badge-provisoire">Provisoire</span>`;
  }

  return `<span class="ue-avg">${formatNote(stats.avg)}</span>${badgeHTML}`;
}

function refreshUECardHeader(ueCard, ue) {
  const stats = computeUEStats(ue);
  ueCard.classList.remove("ue-pass", "ue-fail");
  if (stats.status === "pass") ueCard.classList.add("ue-pass");
  if (stats.status === "fail" || stats.status === "invalid") ueCard.classList.add("ue-fail");

  const resultBlock = ueCard.querySelector(".ue-result");
  if (resultBlock) {
    resultBlock.innerHTML = renderUEResultHTML(stats);
  }

  const minBanner = ueCard.querySelector(".ue-min-banner");
  if (minBanner) {
    updateMinBanner(minBanner, stats);
  }
}

function renderRecap() {
  const s7 = computeSemesterStats("s7");
  const s8 = computeSemesterStats("s8");
  tabContent.innerHTML = "";

  const allRattrapages = [
    ...s7.rattrapages.map((r) => ({ sem: "S7", ...r })),
    ...s8.rattrapages.map((r) => ({ sem: "S8", ...r }))
  ];

  const rattrapageCard = document.createElement("article");
  rattrapageCard.className = "card recap-card";
  if (allRattrapages.length > 0) {
    rattrapageCard.innerHTML = `
      <h2>UE à rattraper (moyenne &lt; 10/20 ou validation impossible)</h2>
      <table class="recap-table">
        <thead><tr><th>Semestre</th><th>UE</th><th>Intitulé</th><th>ECTS</th><th>Moyenne</th></tr></thead>
        <tbody>
          ${allRattrapages
            .map(
              (r) => `
            <tr>
              <td><strong>${r.sem}</strong></td>
              <td>${r.ue.code}</td>
              <td>${getDisplayUEName(r.ue)}</td>
              <td>${r.ue.ects}</td>
              <td><span class="badge badge-warn">${formatNote(r.avg)}</span></td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  } else {
    rattrapageCard.innerHTML = `
      <h2>Rattrapages</h2>
      <p style="margin:0;color:var(--text-muted);">Aucune UE sous la barre des 10/20 pour le moment.</p>
    `;
  }
  tabContent.appendChild(rattrapageCard);

  const buildSemTable = (title, semStats) => {
    const card = document.createElement("article");
    card.className = "card recap-card";
    card.innerHTML = `
      <h2>${title} — ${formatNote(semStats.avg)} (${semStats.ectsEarned}/${semStats.totalEcts} ECTS)</h2>
      <table class="recap-table">
        <thead><tr><th>UE</th><th>Intitulé</th><th>ECTS</th><th>Moyenne</th><th>Statut / Min. requis</th></tr></thead>
        <tbody>
          ${semStats.ues
            .map((ue) => {
              const st = computeUEStats(ue);
              let badge = `<span class="badge badge-pending">Aucune note</span>`;
              if (st.status === "invalid") {
                badge = `<span class="badge badge-warn">Coeff. ≠ 100%</span>`;
              } else if (st.status === "pass") {
                badge = `<span class="badge badge-ok">Validée</span>`;
              } else if (st.status === "fail") {
                badge = `<span class="badge badge-warn">Rattrapage</span>`;
              } else if (st.status === "provisoire") {
                const minTxt = st.minRequired <= 0 ? "0,00/20 min." : `Min. ${formatNote(st.minRequired)}`;
                badge = `<span class="badge badge-provisoire">Provisoire (${minTxt})</span>`;
              }
              return `
                <tr>
                  <td><strong>${ue.code}</strong></td>
                  <td>${getDisplayUEName(ue)}</td>
                  <td>${ue.ects}</td>
                  <td>${st.isPassFail ? "Sans grade" : formatNote(st.avg)}</td>
                  <td>${badge}</td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;
    return card;
  };

  tabContent.appendChild(buildSemTable("Détail Semestre 7", s7));
  tabContent.appendChild(buildSemTable("Détail Semestre 8", s8));
}

// Event Listeners
selectDomain.addEventListener("change", (e) => {
  state.domainId = e.target.value;
  saveState();
  renderActiveTab();
});

checkOption.addEventListener("change", (e) => {
  state.includeOption = e.target.checked;
  saveState();
  renderActiveTab();
});

document.querySelectorAll(".tab").forEach((tabBtn) => {
  tabBtn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabBtn.classList.add("active");
    tabBtn.setAttribute("aria-selected", "true");
    state.activeTab = tabBtn.dataset.tab;
    saveState();
    renderActiveTab();
  });
});

document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment effacer toutes vos notes saisies ?")) {
    state = structuredClone(DEFAULT_STATE);
    saveState();
    initSelectors();
    renderActiveTab();
  }
});

document.getElementById("btn-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `notes-m1-junia-${state.domainId}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("input-import").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      state = { ...structuredClone(DEFAULT_STATE), ...parsed };
      if (!DOMAINS[state.domainId]) state.domainId = DEFAULT_STATE.domainId;
      if (!state.customModuleEvals || typeof state.customModuleEvals !== "object") {
        state.customModuleEvals = {};
      }
      saveState();
      initSelectors();
      renderActiveTab();
    } catch {
      alert("Fichier JSON invalide.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Init
initSelectors();
document.querySelectorAll(".tab").forEach((b) => {
  const isAct = b.dataset.tab === state.activeTab;
  b.classList.toggle("active", isAct);
  b.setAttribute("aria-selected", String(isAct));
});
renderActiveTab();
