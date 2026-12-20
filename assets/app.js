/* HARNESS — shared site behavior.
   Works across all pages. Page-specific features activate only when their DOM exists. */
(function () {
  "use strict";

  var DATA = window.HARNESS_DATA;
  if (!DATA) return;

  var MODULES = DATA.modules;
  var RESOURCES = DATA.resources;
  var TRACKS = DATA.tracks;
  var STORAGE_KEY = "harness-ai-v2";
  var PAGE = document.body.getAttribute("data-page") || "";

  var $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  var TOTAL_LESSONS = MODULES.reduce(function (total, module) {
    return total + module.lessons.length;
  }, 0);
  var TOTAL_MODULES = MODULES.length;

  function defaultState() {
    return { done: {}, track: "engineer", theme: "light", notes: "" };
  }

  function loadState() {
    var fallback = defaultState();
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (!raw || typeof raw !== "object") return fallback;
      var done = raw.done && typeof raw.done === "object" && !Array.isArray(raw.done) ? raw.done : {};
      var track = TRACKS[raw.track] ? raw.track : "engineer";
      return {
        done: done,
        track: track,
        theme: raw.theme === "dark" ? "dark" : "light",
        notes: typeof raw.notes === "string" ? raw.notes : ""
      };
    } catch (error) {
      return fallback;
    }
  }

  var state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      return false;
    }
  }

  function lessonKey(moduleIndex, lessonIndex) {
    return moduleIndex + "-" + lessonIndex;
  }

  function isDone(key) {
    return Boolean(state.done[key]);
  }

  function completedCount() {
    var total = 0;
    MODULES.forEach(function (module, moduleIndex) {
      module.lessons.forEach(function (_, lessonIndex) {
        if (isDone(lessonKey(moduleIndex, lessonIndex))) total += 1;
      });
    });
    return total;
  }

  function moduleDoneCount(moduleIndex) {
    var count = 0;
    MODULES[moduleIndex].lessons.forEach(function (_, lessonIndex) {
      if (isDone(lessonKey(moduleIndex, lessonIndex))) count += 1;
    });
    return count;
  }

  function completedModules() {
    return MODULES.filter(function (module, moduleIndex) {
      return moduleDoneCount(moduleIndex) === module.lessons.length;
    }).length;
  }

  function nextLesson() {
    for (var moduleIndex = 0; moduleIndex < MODULES.length; moduleIndex += 1) {
      var module = MODULES[moduleIndex];
      for (var lessonIndex = 0; lessonIndex < module.lessons.length; lessonIndex += 1) {
        var key = lessonKey(moduleIndex, lessonIndex);
        if (!isDone(key)) {
          return {
            moduleIndex: moduleIndex,
            lessonIndex: lessonIndex,
            key: key,
            module: module,
            lesson: module.lessons[lessonIndex],
            href: "curriculum.html#lesson-" + moduleIndex + "-" + lessonIndex
          };
        }
      }
    }
    return null;
  }

  function formatMinutes(minutes) {
    if (minutes < 60) return minutes + "m";
    var hours = Math.floor(minutes / 60);
    var remainder = minutes % 60;
    return hours + "h" + (remainder ? " " + remainder + "m" : "");
  }

  /* ---------- theme ---------- */

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    var button = $("#themeToggle");
    if (button) {
      var target = state.theme === "dark" ? "light" : "dark";
      button.setAttribute("aria-label", "Switch to " + target + " theme");
      button.setAttribute("title", "Switch to " + target + " theme");
    }
    var themeColor = $("#themeColor");
    if (themeColor) {
      themeColor.setAttribute("content", state.theme === "dark" ? "#0d0e0c" : "#f3f0e7");
    }
  }

  function initTheme() {
    applyTheme();
    var button = $("#themeToggle");
    if (!button) return;
    button.addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      applyTheme();
    });
  }

  /* ---------- shared header progress ---------- */

  function updateHeaderProgress() {
    var count = completedCount();
    var percent = TOTAL_LESSONS ? Math.round((count / TOTAL_LESSONS) * 100) : 0;
    var ring = $("#progressRing");
    var label = $("#progressLabel");
    var link = $("#progressLink");

    if (ring) ring.style.setProperty("--p", percent);
    if (label) label.textContent = count + " / " + TOTAL_LESSONS;
    if (link) {
      link.setAttribute(
        "aria-label",
        "Lesson progress: " + count + " of " + TOTAL_LESSONS + " lessons complete, " + percent + "%"
      );
      link.setAttribute("title", count + " of " + TOTAL_LESSONS + " lessons complete");
    }
  }

  /* ---------- home page ---------- */

  function updateHomeProgress() {
    var count = completedCount();
    var percent = TOTAL_LESSONS ? Math.round((count / TOTAL_LESSONS) * 100) : 0;
    var next = nextLesson();
    var startLink = $("#startLink");
    var startLabel = $("#startLabel");

    if (startLink && startLabel) {
      if (!next) {
        startLabel.textContent = "Review your notes";
        startLink.setAttribute("href", "notebook.html");
      } else if (count === 0) {
        startLabel.textContent = "Start the curriculum";
        startLink.setAttribute("href", "curriculum.html#module-0");
      } else {
        startLabel.textContent = "Continue learning";
        startLink.setAttribute("href", next.href);
      }
    }

    var homePercent = $("#homePercent");
    var homeCount = $("#homeCount");
    var homeBar = $("#homeBar");
    if (homeBar) homeBar.style.width = percent + "%";
    if (homePercent) homePercent.textContent = percent + "%";
    if (homeCount) homeCount.textContent = count + " of " + TOTAL_LESSONS + " lessons";

    var homeNextTitle = $("#homeNextTitle");
    var homeNextMeta = $("#homeNextMeta");
    var homeNextLink = $("#homeNextLink");
    var homeNextLabel = $("#homeNextLabel");
    if (!homeNextTitle) return;

    if (next) {
      homeNextTitle.textContent = next.lesson.title;
      if (homeNextMeta) {
        homeNextMeta.textContent =
          next.module.num + " · " + next.module.stage + " · " + formatMinutes(next.lesson.mins);
      }
      if (homeNextLink) homeNextLink.setAttribute("href", next.href);
      if (homeNextLabel) homeNextLabel.textContent = count === 0 ? "Start with this lesson" : "Continue with this lesson";
    } else {
      homeNextTitle.textContent = "Every lesson is checked off.";
      if (homeNextMeta) homeNextMeta.textContent = "Now write the memo—and keep the loop going.";
      if (homeNextLink) homeNextLink.setAttribute("href", "notebook.html");
      if (homeNextLabel) homeNextLabel.textContent = "Open your notebook";
    }
  }

  /* ---------- curriculum page ---------- */

  function applyTrackToQuery(track) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("track", track);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* URL updates are a convenience; state is still saved locally. */
    }
  }

  function updateCurriculumProgress() {
    var modulesRoot = $("#modules");
    if (!modulesRoot) return;

    MODULES.forEach(function (module, moduleIndex) {
      var done = moduleDoneCount(moduleIndex);
      var count = modulesRoot.querySelector('[data-count-for="' + moduleIndex + '"]');
      if (count) count.textContent = done + "/" + module.lessons.length;

      var details = document.getElementById("module-" + moduleIndex);
      if (!details) return;
      details.classList.toggle("is-complete", done === module.lessons.length);

      var tag = details.querySelector(".core-tag");
      if (tag) {
        var core = TRACKS[state.track].core.indexOf(module.id) !== -1;
        tag.textContent = core ? "Core" : "Elective";
        tag.classList.toggle("is-elective", !core);
      }
    });

    var track = TRACKS[state.track];
    $$("#trackPicker .track-card").forEach(function (button) {
      var selected = button.getAttribute("data-track") === state.track;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    var pathName = $("#pathName");
    var pathOutcome = $("#pathOutcome");
    var pathSequence = $("#pathSequence");
    if (pathName) pathName.textContent = track.name;
    if (pathOutcome) pathOutcome.textContent = track.outcome;
    if (pathSequence) {
      pathSequence.innerHTML = track.core
        .map(function (moduleId) {
          var module = MODULES.filter(function (item) { return item.id === moduleId; })[0];
          return '<span>' + (module ? module.num : moduleId) + "</span>";
        })
        .join('<i aria-hidden="true">→</i>');
    }
  }

  function selectTrack(track) {
    if (!TRACKS[track] || state.track === track) return;
    state.track = track;
    save();
    applyTrackToQuery(track);
    updateCurriculumProgress();
  }

  function goToHash(smooth) {
    var raw = window.location.hash.replace(/^#/, "");
    if (!raw) return false;
    var id = raw;
    try { id = decodeURIComponent(raw); } catch (error) {}
    var target = document.getElementById(id);
    if (!target) return false;

    if (id.indexOf("lesson-") === 0) {
      var details = target.closest("details");
      if (details) details.open = true;
    } else if (id.indexOf("module-") === 0 && target.tagName === "DETAILS") {
      target.open = true;
    } else {
      return false;
    }

    window.setTimeout(function () {
      target.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: id.indexOf("lesson-") === 0 ? "center" : "start"
      });
    }, 30);
    return true;
  }

  function initCurriculum() {
    var modulesRoot = $("#modules");
    if (!modulesRoot) return;

    var queryTrack = null;
    try {
      queryTrack = new URLSearchParams(window.location.search).get("track");
    } catch (error) {}
    if (queryTrack && TRACKS[queryTrack]) {
      state.track = queryTrack;
      save();
    }

    $$(".lesson-check", modulesRoot).forEach(function (input) {
      var done = isDone(input.getAttribute("data-lesson"));
      input.checked = done;
      var row = input.closest(".lesson");
      if (row) row.classList.toggle("is-done", done);
    });

    modulesRoot.addEventListener("change", function (event) {
      var input = event.target.closest(".lesson-check");
      if (!input) return;
      var key = input.getAttribute("data-lesson");
      if (input.checked) state.done[key] = 1;
      else delete state.done[key];
      var row = input.closest(".lesson");
      if (row) row.classList.toggle("is-done", input.checked);
      save();
      refresh();
    });

    var picker = $("#trackPicker");
    if (picker) {
      picker.addEventListener("click", function (event) {
        var button = event.target.closest(".track-card[data-track]");
        if (button) selectTrack(button.getAttribute("data-track"));
      });
    }

    var openAll = $("#expandAll");
    var closeAll = $("#collapseAll");
    if (openAll) {
      openAll.addEventListener("click", function () {
        $$("details.module", modulesRoot).forEach(function (details) { details.open = true; });
      });
    }
    if (closeAll) {
      closeAll.addEventListener("click", function () {
        $$("details.module", modulesRoot).forEach(function (details) { details.open = false; });
      });
    }

    window.addEventListener("hashchange", function () { goToHash(true); });
    window.requestAnimationFrame(function () { goToHash(false); });
  }

  /* ---------- library page ---------- */

  function initLibrary() {
    var grid = $("#resourceGrid");
    if (!grid) return;
    var filters = $("#typeFilters");
    var search = $("#librarySearch");
    var count = $("#resultCount");
    var empty = $("#emptyState");
    var clear = $("#clearFilters");
    var activeType = "All";
    var cards = $$(".resource-card", grid);

    function applyFilters() {
      var query = search ? search.value.trim().toLowerCase() : "";
      var visible = 0;
      cards.forEach(function (card) {
        var type = card.getAttribute("data-type") || "";
        var haystack = card.getAttribute("data-search") || "";
        var show = (activeType === "All" || type === activeType) && (!query || haystack.indexOf(query) !== -1);
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (count) {
        count.textContent = visible === cards.length
          ? "Showing all " + cards.length + " sources"
          : "Showing " + visible + " of " + cards.length + " sources";
      }
      if (empty) empty.hidden = visible !== 0;
      if (grid) grid.hidden = visible === 0;
    }

    function paintChips() {
      if (!filters) return;
      $$(".chip", filters).forEach(function (chip) {
        chip.setAttribute("aria-pressed", chip.getAttribute("data-filter") === activeType ? "true" : "false");
      });
    }

    if (filters) {
      filters.addEventListener("click", function (event) {
        var chip = event.target.closest(".chip[data-filter]");
        if (!chip) return;
        activeType = chip.getAttribute("data-filter") || "All";
        paintChips();
        applyFilters();
      });
    }
    if (search) {
      search.addEventListener("input", applyFilters);
      search.addEventListener("search", applyFilters);
    }
    if (clear) {
      clear.addEventListener("click", function () {
        activeType = "All";
        if (search) search.value = "";
        paintChips();
        applyFilters();
      });
    }

    paintChips();
    applyFilters();
  }

  /* ---------- notebook page ---------- */

  function updateNotebookSummary() {
    var ring = $("#nbRing");
    if (!ring) return;

    var count = completedCount();
    var percent = TOTAL_LESSONS ? Math.round((count / TOTAL_LESSONS) * 100) : 0;
    var next = nextLesson();
    ring.style.setProperty("--p", percent);

    var percentLabel = $("#nbPercent");
    var countLabel = $("#nbCount");
    var modulesLabel = $("#nbModules");
    var trackLabel = $("#nbTrack");
    var nextTitle = $("#nbNextTitle");
    var nextMeta = $("#nbNextMeta");
    var nextLink = $("#nbNextLink");
    var nextLabel = $("#nbNextLabel");

    if (percentLabel) percentLabel.textContent = percent + "%";
    if (countLabel) countLabel.textContent = count + " of " + TOTAL_LESSONS + " lessons";
    if (modulesLabel) {
      modulesLabel.textContent = completedModules() + " of " + TOTAL_MODULES + " modules complete";
    }
    if (trackLabel) trackLabel.textContent = TRACKS[state.track].name;

    if (next) {
      if (nextTitle) nextTitle.textContent = next.lesson.title;
      if (nextMeta) {
        nextMeta.textContent =
          next.module.num + " · " + next.module.stage + " · " + formatMinutes(next.lesson.mins);
      }
      if (nextLink) nextLink.setAttribute("href", next.href);
      if (nextLabel) nextLabel.textContent = "Open next lesson";
    } else {
      if (nextTitle) nextTitle.textContent = "Every lesson is checked off.";
      if (nextMeta) nextMeta.textContent = "Now write the memo—and keep the loop going.";
      if (nextLink) nextLink.setAttribute("href", "#noteField");
      if (nextLabel) nextLabel.textContent = "Open your notes";
    }
  }

  function buildRecord() {
    var count = completedCount();
    var percent = TOTAL_LESSONS ? Math.round((count / TOTAL_LESSONS) * 100) : 0;
    var lines = [];
    var today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    lines.push("# HARNESS — Learning Record", "");
    lines.push("- **Track:** " + TRACKS[state.track].name);
    lines.push("- **Progress:** " + count + " of " + TOTAL_LESSONS + " lessons (" + percent + "%)");
    lines.push("- **Modules complete:** " + completedModules() + " of " + TOTAL_MODULES);
    lines.push("- **Generated:** " + today);
    lines.push("", "## Curriculum", "");

    MODULES.forEach(function (module, moduleIndex) {
      var core = TRACKS[state.track].core.indexOf(module.id) !== -1;
      lines.push("### " + module.num + " · " + module.title + (core ? " — Core" : " — Elective"), "");
      module.lessons.forEach(function (lesson, lessonIndex) {
        var checked = isDone(lessonKey(moduleIndex, lessonIndex)) ? "x" : " ";
        lines.push("- [" + checked + "] " + lesson.title + " (" + formatMinutes(lesson.mins) + ")");
      });
      lines.push("");
    });

    lines.push("## Field notes", "");
    lines.push(state.notes.trim() || "_No field notes yet._");
    lines.push("", "## Primary sources", "");

    MODULES.forEach(function (module) {
      lines.push("### " + module.num + " · " + module.stage);
      module.sources.forEach(function (source) {
        lines.push("- [" + source.label + "](" + source.url + ")");
      });
      lines.push("");
    });

    lines.push("---", "Generated locally by HARNESS — no data left this browser.");
    return lines.join("\n");
  }

  function initNotebook() {
    var noteField = $("#noteField");
    if (!noteField) return;
    var status = $("#noteStatus");
    var exportButton = $("#exportRecord");
    var resetButton = $("#resetNotebook");

    noteField.value = state.notes || "";
    if (status) status.textContent = "Saved locally";

    noteField.addEventListener("input", function () {
      state.notes = noteField.value;
      var saved = save();
      if (status) {
        status.classList.remove("is-saving");
        status.textContent = saved ? "Saved locally" : "Storage unavailable";
      }
    });

    if (exportButton) {
      exportButton.addEventListener("click", function () {
        state.notes = noteField.value;
        save();
        var blob = new Blob([buildRecord()], { type: "text/markdown;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "harness-learning-record.md";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        if (status) status.textContent = "Record exported";
      });
    }

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        var confirmed = window.confirm(
          "Reset all progress, field notes, and preferences stored in this browser? This cannot be undone."
        );
        if (!confirmed) return;
        try { localStorage.removeItem(STORAGE_KEY); } catch (error) {}
        window.location.reload();
      });
    }
  }

  /* ---------- boot ---------- */

  function refresh() {
    updateHeaderProgress();
    updateHomeProgress();
    updateNotebookSummary();
    updateCurriculumProgress();
  }

  initTheme();

  if (PAGE === "curriculum") initCurriculum();
  if (PAGE === "library") initLibrary();
  if (PAGE === "notebook") initNotebook();

  refresh();
})();
