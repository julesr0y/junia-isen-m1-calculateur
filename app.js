// Utilise les constantes globales définies dans data.js (compatible file:// et hébergement statique)

const STORAGE_KEY = "junia_isen_m1_2025_2026_v1";

const DEFAULT_STATE = {
  domainId: "big_data",
  secondaryDomainId: "big_data",
  profile: "expert",
  includeOption: false,
  activeTab: "s7",
  expertChoices: {}, // e.g. { "big_data.s8": 0 }
  grades: {},        // e.g. { "analyse_r.ef": 14.5 }
  customEvalCoeffs: {},    // e.g. { "analyse_r.ef": 60 }
  customModuleWeights: {}, // e.g. { "compta": 40 } (in %)
  stageValidated: false
};

let state = loadState();
let saveTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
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
const secondaryGroup = document.getElementById("secondary-domain-group");
const selectSecondary = document.getElementById("select-secondary-domain");
const profileGroup = document.getElementById("profile-group");
const profileFixedGroup = document.getElementById("profile-fixed-group");
const selectProfile = document.getElementById("select-profile");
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
  if (ue.modules.length === 1 && ue.name.startsWith("Module de ")) {
    return ue.modules[0].name;
  }
  return ue.name;
}

function getDisplayUETypeTag(ue) {
  if (ue.modules.length === 1 && ue.name.startsWith("Module de ")) {
    if (ue.name.includes("Expert")) return "Profil Expert · ";
    if (ue.name.includes("Manager")) return "Profil Manager · ";
    if (ue.name.includes("Ingénieur d'affaires")) return "Ing. d'affaires · ";
    return "Base domaine · ";
  }
  return "";
}

function initSelectors() {
  selectDomain.innerHTML = "";
  selectSecondary.innerHTML = "";

  Object.values(DOMAINS).forEach((dom) => {
    const opt = document.createElement("option");
    opt.value = dom.id;
    opt.textContent = dom.name;
    selectDomain.appendChild(opt);

    if (dom.isSecondaryEligible) {
      const optSec = document.createElement("option");
      optSec.value = dom.id;
      optSec.textContent = dom.name;
      selectSecondary.appendChild(optSec);
    }
  });

  selectDomain.value = state.domainId;
  selectSecondary.value = state.secondaryDomainId;
  selectProfile.value = state.profile;
  checkOption.checked = state.includeOption;

  syncConfigVisibility();
}

function syncConfigVisibility() {
  const dom = DOMAINS[state.domainId];
  secondaryGroup.hidden = !dom.requiresSecondaryDomain;
  profileGroup.hidden = !dom.hasProfileChoice;
  profileFixedGroup.hidden = dom.hasProfileChoice;
}

function getSemesterUEs(semester) {
  const dom = DOMAINS[state.domainId];
  const common = semester === "s7" ? COMMON_S7 : COMMON_S8;
  const ues = [];

  if (dom.requiresSecondaryDomain) {
    const secDom = DOMAINS[state.secondaryDomainId];
    ues.push(...secDom[semester].base);
    ues.push(dom[semester].profileFixed);
  } else {
    const semData = dom[semester];
    ues.push(...semData.base);

    if (dom.hasProfileChoice) {
      if (state.profile === "manager") {
        ues.push(semData.manager);
      } else if (semData.expertChoices) {
        const key = `${dom.id}.${semester}`;
        const idx = state.expertChoices[key] ?? 0;
        ues.push({
          ...semData.expertChoices[idx],
          _choiceList: semData.expertChoices,
          _choiceKey: key,
          _choiceIndex: idx
        });
      } else if (semData.expert) {
        ues.push(semData.expert);
      }
    }
  }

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

function computeModuleStats(mod) {
  if (mod.isPassFail) return { avg: null, isComplete: false, filledPct: 0, totalPct: 0 };
  const entries = Object.entries(mod.evals);
  if (entries.length === 0) return { avg: null, isComplete: false, filledPct: 0, totalPct: 0 };

  let weightedSum = 0;
  let filledPct = 0;
  let totalPct = 0;

  for (const [evalKey, defaultPct] of entries) {
    const pct = getEvalPct(mod, evalKey, defaultPct);
    totalPct += pct;
    const val = state.grades[`${mod.id}.${evalKey}`];
    if (val !== undefined && val !== null && val !== "" && !Number.isNaN(Number(val))) {
      weightedSum += Number(val) * pct;
      filledPct += pct;
    }
  }

  return {
    avg: filledPct > 0 ? weightedSum / filledPct : null,
    isComplete: filledPct > 0 && filledPct === totalPct && totalPct > 0,
    filledPct,
    totalPct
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

  for (const mod of activeModules) {
    const modWeight = getModuleWeight(mod);
    totalWeight += modWeight;
    const entries = Object.entries(mod.evals);
    const modTotalPct = entries.reduce((acc, [k, p]) => acc + getEvalPct(mod, k, p), 0);
    if (modTotalPct === 0 || modWeight === 0) continue;

    for (const [evalKey, defaultPct] of entries) {
      const pct = getEvalPct(mod, evalKey, defaultPct);
      const evalWeightInUE = modWeight * (pct / modTotalPct);
      const val = state.grades[`${mod.id}.${evalKey}`];
      if (val !== undefined && val !== null && val !== "" && !Number.isNaN(Number(val))) {
        filledWeightedSum += Number(val) * evalWeightInUE;
        filledWeight += evalWeightInUE;
      }
    }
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
    if (stats.status === "fail") ueCard.classList.add("ue-fail");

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

    // Optional choice selector for Expert "Au choix"
    if (ue._choiceList) {
      const choiceBar = document.createElement("div");
      choiceBar.className = "ue-choice-bar";
      const label = document.createElement("strong");
      label.textContent = "Module au choix (Profil Expert) :";
      const sel = document.createElement("select");
      ue._choiceList.forEach((choiceUe, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.textContent = choiceUe.modules[0].name;
        if (idx === ue._choiceIndex) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", (e) => {
        state.expertChoices[ue._choiceKey] = Number(e.target.value);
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

        const evalsGrid = document.createElement("div");
        evalsGrid.className = "evals-grid";

        Object.entries(mod.evals).forEach(([evalKey, defaultPct]) => {
          const item = document.createElement("div");
          item.className = "eval-item";
          const inputId = `inp_${ue.id}_${mod.id}_${evalKey}`;
          const storedVal = state.grades[`${mod.id}.${evalKey}`] ?? "";

          const lbl = document.createElement("label");
          lbl.setAttribute("for", inputId);

          const renderEvalLabel = () => {
            lbl.innerHTML = "";
            const nameSpan = document.createElement("span");
            nameSpan.textContent = `${EVALUATION_LABELS[evalKey] || evalKey} `;
            lbl.appendChild(nameSpan);

            const curPct = getEvalPct(mod, evalKey, defaultPct);
            lbl.appendChild(
              createEditableCoef({
                currentVal: curPct,
                originalVal: defaultPct,
                onChange: (newVal) => {
                  if (!state.customEvalCoeffs) state.customEvalCoeffs = {};
                  const key = `${mod.id}.${evalKey}`;
                  if (newVal === defaultPct) delete state.customEvalCoeffs[key];
                  else state.customEvalCoeffs[key] = newVal;
                  saveState();
                  renderEvalLabel();
                  modAvgEl.textContent = formatModuleAvgText(computeModuleStats(mod));
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                },
                onReset: () => {
                  const key = `${mod.id}.${evalKey}`;
                  if (state.customEvalCoeffs) delete state.customEvalCoeffs[key];
                  saveState();
                  renderEvalLabel();
                  modAvgEl.textContent = formatModuleAvgText(computeModuleStats(mod));
                  refreshUECardHeader(ueCard, ue);
                  updateSummaryDashboard();
                }
              })
            );
          };
          renderEvalLabel();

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
              delete state.grades[`${mod.id}.${evalKey}`];
            } else {
              let num = Number(raw);
              if (num < 0) num = 0;
              if (num > 20) num = 20;
              state.grades[`${mod.id}.${evalKey}`] = num;
            }
            saveState();
            modAvgEl.textContent = formatModuleAvgText(computeModuleStats(mod));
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

        modRow.appendChild(modInfo);
        modRow.appendChild(evalsGrid);
        modRow.appendChild(modAvgEl);
        modList.appendChild(modRow);
      });

      ueCard.appendChild(modList);
    }

    tabContent.appendChild(ueCard);
  });
}

function formatModuleAvgText(modStats) {
  if (modStats.avg === null) return "— / 20";
  if (modStats.isComplete) return formatNote(modStats.avg);
  return `${formatNote(modStats.avg)} (${modStats.filledPct}%)`;
}

function updateMinBanner(bannerEl, stats) {
  bannerEl.className = "ue-min-banner";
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
  if (stats.status === "pass") {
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
  if (stats.status === "fail") ueCard.classList.add("ue-fail");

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
              if (st.status === "pass") {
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
  syncConfigVisibility();
  renderActiveTab();
});

selectSecondary.addEventListener("change", (e) => {
  state.secondaryDomainId = e.target.value;
  saveState();
  renderActiveTab();
});

selectProfile.addEventListener("change", (e) => {
  state.profile = e.target.value;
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
