(function () {
  "use strict";

  const STORAGE_KEY = "grammar_study_web_progress_v1";
  const PAGE_SIZE = 10;

  const DATA = window.GRAMMAR_DATA || {
    theory: [],
    vocab: {},
    exercises: {},
    comprehensive: []
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            practice: parsed.practice || {},
            comprehensive: parsed.comprehensive || {},
            miniHistory: parsed.miniHistory || []
          };
        }
      }
    } catch (e) {
      // ignore storage errors
    }
    return { practice: {}, comprehensive: {}, miniHistory: [] };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      // ignore storage errors
    }
  }

  const progress = loadProgress();

  const state = {
    view: "home", // home | topic | mixed-test | comprehensive
    topicId: "danh-tu-1",
    topicTab: "theory", // theory | vocab | practice | mini-test
    vocabCategory: "all",
    vocabHideMeaning: false,
    practiceFilter: "all", // all | mcq | fill | wrong
    practicePage: 1,
    miniTest: null, // { topicId, questions, answers, submitted }
    mixedConfig: { count: 20, timerEnabled: true },
    mixedTest: null, // { questions, answers, submitted, secondsLeft, intervalId }
    compId: DATA.comprehensive[0] ? DATA.comprehensive[0].id : null,
    compPinned: true
  };

  const root = document.getElementById("app-root");

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeAnswer(str) {
    return String(str == null ? "" : str)
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:"()]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function countWords(str) {
    const cleaned = String(str == null ? "" : str).trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).length;
  }

  function isCorrectFill(userVal, acceptedList) {
    const norm = normalizeAnswer(userVal);
    if (!norm) return false;
    return (acceptedList || []).some((ans) => normalizeAnswer(ans) === norm);
  }

  function isQuestionCorrect(q, userVal) {
    if (q.type === "mcq") {
      return userVal === q.answer;
    }
    return isCorrectFill(userVal, q.answers);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getTopicById(id) {
    return DATA.theory.find((t) => t.id === id) || DATA.theory[0];
  }

  function getTopicStats(topicId) {
    const list = DATA.exercises[topicId] || [];
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    list.forEach((q) => {
      const rec = progress.practice[q.id];
      if (rec && rec.checked) {
        answered++;
        if (rec.correct) correct++;
        else wrong++;
      }
    });
    return { total: list.length, answered, correct, wrong };
  }

  function getOverallStats() {
    let total = 0;
    let answered = 0;
    let correct = 0;
    DATA.theory.forEach((t) => {
      const s = getTopicStats(t.id);
      total += s.total;
      answered += s.answered;
      correct += s.correct;
    });
    let compTotal = 0;
    let compCorrect = 0;
    DATA.comprehensive.forEach((ex) => {
      ex.questions.forEach((q) => {
        compTotal++;
        const rec = progress.comprehensive[q.id];
        if (rec && rec.checked && rec.correct) compCorrect++;
      });
    });
    return { total, answered, correct, compTotal, compCorrect };
  }

  function clearMixedTimer() {
    if (state.mixedTest && state.mixedTest.intervalId) {
      clearInterval(state.mixedTest.intervalId);
      state.mixedTest.intervalId = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function updateNavHighlight() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const view = btn.dataset.view;
      const topic = btn.dataset.topic;
      let active = false;
      if (view === "home" && state.view === "home") active = true;
      if (view === "topic" && state.view === "topic" && topic === state.topicId) active = true;
      if (view === "mixed-test" && state.view === "mixed-test") active = true;
      if (view === "comprehensive" && state.view === "comprehensive") active = true;
      btn.classList.toggle("active", active);
    });
  }

  function navigate(view, opts) {
    opts = opts || {};
    if (view !== "mixed-test") {
      clearMixedTimer();
    }
    state.view = view;
    if (opts.topicId) {
      if (state.topicId !== opts.topicId) {
        state.vocabCategory = "all";
        state.practiceFilter = "all";
        state.practicePage = 1;
        state.miniTest = null;
      }
      state.topicId = opts.topicId;
    }
    if (opts.topicTab) {
      state.topicTab = opts.topicTab;
    }
    if (opts.compId) {
      state.compId = opts.compId;
    }
    updateNavHighlight();
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // ---------- RENDERERS ----------

  function render() {
    updateNavHighlight();
    if (state.view === "home") {
      root.innerHTML = renderHome();
    } else if (state.view === "topic") {
      root.innerHTML = renderTopic();
    } else if (state.view === "mixed-test") {
      root.innerHTML = renderMixedTest();
    } else if (state.view === "comprehensive") {
      root.innerHTML = renderComprehensive();
    }
    bindEvents();
  }

  function renderHome() {
    const overall = getOverallStats();
    const cardsHtml = DATA.theory.map((t, idx) => {
      const s = getTopicStats(t.id);
      const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;
      const vocabCount = (DATA.vocab[t.id] || []).length;
      return `
        <article class="card topic-card">
          <div>
            <div class="topic-card-header">
              <span class="topic-num">Chuyên đề ${idx + 1}</span>
              <span class="tag">${vocabCount} từ vựng • ${s.total} câu</span>
            </div>
            <h3 class="topic-title">${escapeHtml(t.title)}</h3>
            <p class="topic-summary">${escapeHtml(t.summary)}</p>
          </div>
          <div>
            <div class="progress-meta">
              <span>Đã làm: ${s.answered}/${s.total} câu</span>
              <span>Đúng: ${s.correct}</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-goto-topic="${t.id}" data-goto-tab="theory">Học lý thuyết</button>
            <button type="button" class="btn btn-sm" data-goto-topic="${t.id}" data-goto-tab="vocab">Từ vựng</button>
            <button type="button" class="btn btn-sm" data-goto-topic="${t.id}" data-goto-tab="practice">100 bài tập</button>
            <button type="button" class="btn btn-sm" data-goto-topic="${t.id}" data-goto-tab="mini-test">Mini test</button>
          </div>
        </article>
      `;
    }).join("");

    return `
      <div class="page-header">
        <h1 class="page-title">Tổng quan ôn tập ngữ pháp</h1>
        <p class="page-desc">Chỉ gồm đúng 4 chuyên đề trong tài liệu đã gửi. Học lý thuyết, ôn từ vựng, luyện 100 câu mỗi chuyên đề và làm bài đọc vận dụng toàn diện.</p>
      </div>

      <section class="grid-4" style="margin-bottom: 1.25rem;">
        <div class="stat-box">
          <div class="stat-value">${DATA.theory.length}</div>
          <div class="stat-label">Chuyên đề ngữ pháp</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${overall.answered}/${overall.total}</div>
          <div class="stat-label">Câu bài tập mẫu đã làm</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${overall.correct}</div>
          <div class="stat-label">Câu bài tập mẫu trả lời đúng</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${overall.compCorrect}/${overall.compTotal}</div>
          <div class="stat-label">Câu vận dụng toàn diện đúng</div>
        </div>
      </section>

      <section class="grid-2" style="margin-bottom: 1.25rem;">
        ${cardsHtml}
      </section>

      <section class="grid-2">
        <div class="card">
          <h3 class="card-title">Kiểm tra tổng hợp 4 chuyên đề</h3>
          <p class="topic-summary" style="margin-bottom: 0.85rem;">Trộn ngẫu nhiên 20 hoặc 40 câu từ cả 4 chuyên đề, có đồng hồ tùy chọn và thống kê điểm theo từng phần để biết chỗ còn yếu.</p>
          <button type="button" class="btn btn-primary btn-sm" data-goto-view="mixed-test">Bắt đầu kiểm tra tổng hợp</button>
        </div>
        <div class="card">
          <h3 class="card-title">Bài tập vận dụng toàn diện (có Ghim bài)</h3>
          <p class="topic-summary" style="margin-bottom: 0.85rem;">Gồm ${DATA.comprehensive.length} bài đọc hiểu &amp; điền từ theo mẫu bức thư gửi Lana (giới hạn không quá 2 từ, có nút Ghim bài tiện đọc).</p>
          <button type="button" class="btn btn-primary btn-sm" data-goto-view="comprehensive">Mở bài vận dụng toàn diện</button>
        </div>
      </section>

      <div class="action-bar" style="margin-top: 1.25rem;">
        <span style="font-size: 0.86rem; color: var(--muted);">Muốn làm lại toàn bộ từ đầu?</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" id="btn-reset-all">Xóa toàn bộ tiến độ</button>
      </div>
    `;
  }

  function renderTopic() {
    const topic = getTopicById(state.topicId);
    const tabs = [
      { id: "theory", label: "Lý thuyết & Cách dùng" },
      { id: "vocab", label: "Từ vựng liên quan" },
      { id: "practice", label: "Bài tập mẫu (" + (DATA.exercises[topic.id] || []).length + " câu)" },
      { id: "mini-test", label: "Kiểm tra chủ điểm" }
    ];

    let bodyHtml = "";
    if (state.topicTab === "theory") bodyHtml = renderTheoryTab(topic);
    else if (state.topicTab === "vocab") bodyHtml = renderVocabTab(topic);
    else if (state.topicTab === "practice") bodyHtml = renderPracticeTab(topic);
    else if (state.topicTab === "mini-test") bodyHtml = renderMiniTestTab(topic);

    return `
      <div class="page-header">
        <h1 class="page-title">${escapeHtml(topic.title)}</h1>
        <p class="page-desc">${escapeHtml(topic.summary)}</p>
      </div>
      <div class="tabs" role="tablist">
        ${tabs.map((tab) => `
          <button type="button" role="tab" class="tab-btn ${state.topicTab === tab.id ? "active" : ""}" data-topic-tab="${tab.id}">
            ${escapeHtml(tab.label)}
          </button>
        `).join("")}
      </div>
      ${bodyHtml}
    `;
  }

  function renderTheoryTab(topic) {
    return topic.sections.map((sec) => {
      let inner = "";
      if (sec.rule) {
        inner += `<div class="rule-box"><strong>Quy tắc:</strong> ${escapeHtml(sec.rule)}</div>`;
      }
      if (sec.table) {
        inner += `
          <div style="overflow-x:auto;">
            <table class="theory-table">
              <thead>
                <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${sec.table.rows.map((row) => `
                  <tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      }
      if (sec.bullets) {
        inner += `<ul class="theory-list">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`;
      }
      if (sec.irregulars) {
        inner += `
          <div class="irregular-grid">
            ${sec.irregulars.map((item) => `<div class="irregular-item">${escapeHtml(item)}</div>`).join("")}
          </div>
        `;
      }
      return `
        <section class="theory-section">
          <h3>${escapeHtml(sec.heading)}</h3>
          ${inner}
        </section>
      `;
    }).join("") + `
      <div class="action-bar">
        <span style="font-size: 0.9rem; color: var(--muted);">Đọc xong lý thuyết? Chuyển sang từ vựng hoặc làm bài tập mẫu.</span>
        <div class="card-actions">
          <button type="button" class="btn btn-sm" data-topic-tab="vocab">Xem từ vựng</button>
          <button type="button" class="btn btn-primary btn-sm" data-topic-tab="practice">Làm 100 câu bài tập</button>
        </div>
      </div>
    `;
  }

  function renderVocabTab(topic) {
    const items = DATA.vocab[topic.id] || [];
    const cats = [];
    items.forEach((it) => {
      if (cats.indexOf(it.category) === -1) cats.push(it.category);
    });
    const filtered = state.vocabCategory === "all"
      ? items
      : items.filter((it) => it.category === state.vocabCategory);

    return `
      <div class="toolbar">
        <div class="filter-group">
          <button type="button" class="chip ${state.vocabCategory === "all" ? "active" : ""}" data-vocab-cat="all">Tất cả (${items.length})</button>
          ${cats.map((c) => `
            <button type="button" class="chip ${state.vocabCategory === c ? "active" : ""}" data-vocab-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
          `).join("")}
        </div>
        <button type="button" class="btn btn-sm" id="btn-toggle-meaning">
          ${state.vocabHideMeaning ? "Hiện tất cả nghĩa" : "Ẩn nghĩa để tự ôn"}
        </button>
      </div>
      <div class="card" style="padding: 0; overflow-x: auto;">
        <table class="theory-table">
          <thead>
            <tr>
              <th style="width:22%;">Từ / Cụm từ</th>
              <th style="width:24%;">Nhóm ngữ pháp</th>
              <th style="width:20%;">Nghĩa tiếng Việt ${state.vocabHideMeaning ? "(bấm để xem)" : ""}</th>
              <th>Ví dụ</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((it) => `
              <tr>
                <td><strong>${escapeHtml(it.word)}</strong></td>
                <td><span class="tag">${escapeHtml(it.category)}</span></td>
                <td>
                  <span class="${state.vocabHideMeaning ? "meaning-hidden" : ""}" data-reveal-meaning>
                    ${escapeHtml(it.meaning)}
                  </span>
                </td>
                <td>${escapeHtml(it.example)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function getFilteredPractice(topicId) {
    const all = DATA.exercises[topicId] || [];
    if (state.practiceFilter === "mcq") return all.filter((q) => q.type === "mcq");
    if (state.practiceFilter === "fill") return all.filter((q) => q.type === "fill");
    if (state.practiceFilter === "wrong") {
      return all.filter((q) => {
        const rec = progress.practice[q.id];
        return rec && rec.checked && !rec.correct;
      });
    }
    return all;
  }

  function renderPracticeTab(topic) {
    const stats = getTopicStats(topic.id);
    const filtered = getFilteredPractice(topic.id);
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.practicePage > totalPages) state.practicePage = totalPages;
    const start = (state.practicePage - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(start, start + PAGE_SIZE);

    const pagerHtml = totalPages > 1 ? `
      <div class="set-pager" aria-label="Chọn bộ câu hỏi">
        ${Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
          const sNum = (p - 1) * PAGE_SIZE + 1;
          const eNum = Math.min(filtered.length, p * PAGE_SIZE);
          return `<button type="button" class="pager-btn ${state.practicePage === p ? "active" : ""}" data-page="${p}">Bộ ${p} (${sNum}-${eNum})</button>`;
        }).join("")}
      </div>
    ` : "";

    let listHtml = "";
    if (!pageItems.length) {
      listHtml = `<div class="empty-state">Chưa có câu hỏi nào trong bộ lọc này.</div>`;
    } else {
      listHtml = pageItems.map((q, idx) => renderPracticeQuestionCard(q, start + idx + 1)).join("");
    }

    return `
      <div class="toolbar">
        <div class="filter-group">
          <button type="button" class="chip ${state.practiceFilter === "all" ? "active" : ""}" data-pfilter="all">Tất cả (${stats.total})</button>
          <button type="button" class="chip ${state.practiceFilter === "mcq" ? "active" : ""}" data-pfilter="mcq">Trắc nghiệm</button>
          <button type="button" class="chip ${state.practiceFilter === "fill" ? "active" : ""}" data-pfilter="fill">Điền từ</button>
          <button type="button" class="chip ${state.practiceFilter === "wrong" ? "active" : ""}" data-pfilter="wrong">Câu làm sai (${stats.wrong})</button>
        </div>
        <div style="font-size:0.84rem; color: var(--muted);">
          Đã làm: <strong>${stats.answered}/${stats.total}</strong> • Đúng: <strong style="color:var(--ok);">${stats.correct}</strong>
        </div>
      </div>

      ${pagerHtml}
      ${listHtml}

      ${pageItems.length ? `
        <div class="action-bar">
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-check-set">Kiểm tra cả bộ này</button>
            <button type="button" class="btn btn-sm" id="btn-reset-set">Làm lại bộ này</button>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" data-page="${Math.max(1, state.practicePage - 1)}" ${state.practicePage <= 1 ? "disabled" : ""}>← Bộ trước</button>
            <button type="button" class="btn btn-sm" data-page="${Math.min(totalPages, state.practicePage + 1)}" ${state.practicePage >= totalPages ? "disabled" : ""}>Bộ sau →</button>
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderPracticeQuestionCard(q, num) {
    const rec = progress.practice[q.id] || { value: "", checked: false, correct: false };
    const statusClass = rec.checked ? (rec.correct ? "is-correct" : "is-wrong") : "";

    let inputHtml = "";
    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      inputHtml = `
        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = "option-btn";
            if (rec.checked) {
              if (opt === q.answer) cls += " correct";
              else if (opt === rec.value && !rec.correct) cls += " wrong";
            } else if (opt === rec.value) {
              cls += " selected";
            }
            return `
              <button type="button" class="${cls}" data-practice-mcq="${q.id}" data-option="${escapeHtml(opt)}">
                <span class="option-letter">${letters[i]}.</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    } else {
      inputHtml = `
        <div class="fill-row">
          <input type="text" class="text-input" data-practice-fill="${q.id}" value="${escapeHtml(rec.value || "")}" placeholder="Nhập đáp án..." />
          <button type="button" class="btn btn-primary btn-sm" data-practice-check="${q.id}">Kiểm tra</button>
        </div>
      `;
    }

    const feedbackHtml = rec.checked ? `
      <div class="feedback ${rec.correct ? "ok" : "err"}">
        <strong>${rec.correct ? "Chính xác!" : "Chưa đúng."}</strong>
        ${!rec.correct ? ` Đáp án đúng: <strong>${escapeHtml(q.type === "mcq" ? q.answer : (q.displayAnswer || q.answers[0]))}</strong>.` : ""}
        <span class="explain">${escapeHtml(q.explanation)}</span>
      </div>
    ` : "";

    return `
      <div class="question-card ${statusClass}" data-qcard="${q.id}">
        <div class="q-meta">
          <span>Câu ${num} • ${q.type === "mcq" ? "Trắc nghiệm" : "Điền từ"}</span>
          <span class="tag">${escapeHtml(q.category || "")}</span>
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        ${inputHtml}
        ${feedbackHtml}
      </div>
    `;
  }

  function startMiniTest(topicId) {
    const pool = DATA.exercises[topicId] || [];
    const picked = shuffle(pool).slice(0, Math.min(20, pool.length));
    state.miniTest = {
      topicId,
      questions: picked,
      answers: {},
      submitted: false
    };
    render();
  }

  function renderMiniTestTab(topic) {
    if (!state.miniTest || state.miniTest.topicId !== topic.id) {
      return `
        <div class="card">
          <h3 class="card-title">Kiểm tra chủ điểm — ${escapeHtml(topic.shortTitle)}</h3>
          <p class="topic-summary" style="margin-bottom: 1rem;">
            Hệ thống sẽ rút ngẫu nhiên <strong>20 câu</strong> từ bộ 100 câu của chuyên đề này. Đáp án chỉ hiển thị sau khi bạn bấm <strong>Nộp bài</strong>.
          </p>
          <button type="button" class="btn btn-primary" id="btn-start-mini">Bắt đầu Mini Test (20 câu)</button>
        </div>
      `;
    }

    const mt = state.miniTest;
    let correctCount = 0;
    if (mt.submitted) {
      mt.questions.forEach((q) => {
        if (isQuestionCorrect(q, mt.answers[q.id] || "")) correctCount++;
      });
    }

    const resultBanner = mt.submitted ? `
      <div class="result-banner">
        <div class="result-score">Kết quả: ${correctCount} / ${mt.questions.length} (${Math.round((correctCount / mt.questions.length) * 100)}%)</div>
        <p class="page-desc" style="margin-top:0.25rem;">Xem lại giải thích chi tiết từng câu bên dưới hoặc tạo đề mới.</p>
        <div class="card-actions" style="margin-top:0.75rem;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-start-mini">Làm đề mới (20 câu khác)</button>
        </div>
      </div>
    ` : "";

    const questionsHtml = mt.questions.map((q, idx) => renderQuizCard(q, idx + 1, mt.answers[q.id] || "", mt.submitted, "mini")).join("");

    return `
      ${resultBanner}
      ${questionsHtml}
      ${!mt.submitted ? `
        <div class="action-bar">
          <span style="font-size:0.88rem; color: var(--muted);">Hoàn thành các câu rồi bấm Nộp bài để xem điểm.</span>
          <button type="button" class="btn btn-primary" id="btn-submit-mini">Nộp bài</button>
        </div>
      ` : ""}
    `;
  }

  function renderQuizCard(q, num, userVal, submitted, scope) {
    const ok = submitted ? isQuestionCorrect(q, userVal) : false;
    const statusClass = submitted ? (ok ? "is-correct" : "is-wrong") : "";
    const topicLabel = q._topicTitle ? `<span class="tag">${escapeHtml(q._topicTitle)}</span>` : `<span class="tag">${escapeHtml(q.category || "")}</span>`;

    let inputHtml = "";
    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      inputHtml = `
        <div class="options-list">
          ${q.options.map((opt, i) => {
            let cls = "option-btn";
            if (submitted) {
              if (opt === q.answer) cls += " correct";
              else if (opt === userVal && !ok) cls += " wrong";
            } else if (opt === userVal) {
              cls += " selected";
            }
            return `
              <button type="button" class="${cls}" ${submitted ? "disabled" : ""} data-quiz-scope="${scope}" data-quiz-mcq="${q.id}" data-option="${escapeHtml(opt)}">
                <span class="option-letter">${letters[i]}.</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    } else {
      inputHtml = `
        <div class="fill-row">
          <input type="text" class="text-input" ${submitted ? "disabled" : ""} data-quiz-scope="${scope}" data-quiz-fill="${q.id}" value="${escapeHtml(userVal)}" placeholder="Nhập đáp án..." />
        </div>
      `;
    }

    const feedbackHtml = submitted ? `
      <div class="feedback ${ok ? "ok" : "err"}">
        <strong>${ok ? "Chính xác!" : "Chưa đúng."}</strong>
        ${!ok ? ` Đáp án đúng: <strong>${escapeHtml(q.type === "mcq" ? q.answer : (q.displayAnswer || q.answers[0]))}</strong>.` : ""}
        <span class="explain">${escapeHtml(q.explanation)}</span>
      </div>
    ` : "";

    return `
      <div class="question-card ${statusClass}">
        <div class="q-meta">
          <span>Câu ${num} • ${q.type === "mcq" ? "Trắc nghiệm" : "Điền từ"}</span>
          ${topicLabel}
        </div>
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        ${inputHtml}
        ${feedbackHtml}
      </div>
    `;
  }

  // ---------- MIXED TEST ----------

  function startMixedTest() {
    clearMixedTimer();
    const count = state.mixedConfig.count;
    const perTopic = Math.floor(count / DATA.theory.length);
    let questions = [];
    DATA.theory.forEach((t) => {
      const pool = (DATA.exercises[t.id] || []).map((q) => Object.assign({}, q, { _topicId: t.id, _topicTitle: t.shortTitle }));
      questions = questions.concat(shuffle(pool).slice(0, perTopic));
    });
    questions = shuffle(questions);
    const totalSeconds = count === 20 ? 15 * 60 : 25 * 60;
    state.mixedTest = {
      questions,
      answers: {},
      submitted: false,
      secondsLeft: state.mixedConfig.timerEnabled ? totalSeconds : null,
      intervalId: null
    };
    if (state.mixedConfig.timerEnabled) {
      state.mixedTest.intervalId = setInterval(() => {
        if (!state.mixedTest || state.mixedTest.submitted) {
          clearMixedTimer();
          return;
        }
        state.mixedTest.secondsLeft--;
        const badge = document.getElementById("mixed-timer");
        if (badge) badge.textContent = formatTime(Math.max(0, state.mixedTest.secondsLeft));
        if (state.mixedTest.secondsLeft <= 0) {
          submitMixedTest();
        }
      }, 1000);
    }
    render();
  }

  function submitMixedTest() {
    if (!state.mixedTest) return;
    clearMixedTimer();
    state.mixedTest.submitted = true;
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderMixedTest() {
    if (!state.mixedTest) {
      return `
        <div class="page-header">
          <h1 class="page-title">Kiểm tra tổng hợp 4 chuyên đề</h1>
          <p class="page-desc">Lấy đều câu hỏi từ cả 4 chuyên đề (Danh từ 1, Danh từ 2, Sở hữu cách, Hạn định từ) và thống kê điểm theo từng phần sau khi nộp.</p>
        </div>
        <div class="card">
          <h3 class="card-title">Thiết lập bài kiểm tra</h3>
          <div style="display:flex; flex-direction:column; gap:0.85rem; margin-bottom:1rem;">
            <div>
              <div style="font-size:0.88rem; font-weight:600; margin-bottom:0.35rem;">Số lượng câu hỏi:</div>
              <div class="filter-group">
                <button type="button" class="chip ${state.mixedConfig.count === 20 ? "active" : ""}" data-mixed-count="20">20 câu (5 câu/chuyên đề • 15 phút)</button>
                <button type="button" class="chip ${state.mixedConfig.count === 40 ? "active" : ""}" data-mixed-count="40">40 câu (10 câu/chuyên đề • 25 phút)</button>
              </div>
            </div>
            <label style="display:flex; align-items:center; gap:0.5rem; font-size:0.9rem; cursor:pointer;">
              <input type="checkbox" id="chk-mixed-timer" ${state.mixedConfig.timerEnabled ? "checked" : ""} />
              Bật đồng hồ đếm ngược
            </label>
          </div>
          <button type="button" class="btn btn-primary" id="btn-start-mixed">Bắt đầu làm bài</button>
        </div>
      `;
    }

    const mt = state.mixedTest;
    let totalCorrect = 0;
    const perTopic = {};
    DATA.theory.forEach((t) => {
      perTopic[t.id] = { title: t.shortTitle, correct: 0, total: 0 };
    });

    if (mt.submitted) {
      mt.questions.forEach((q) => {
        const ok = isQuestionCorrect(q, mt.answers[q.id] || "");
        if (ok) totalCorrect++;
        if (perTopic[q._topicId]) {
          perTopic[q._topicId].total++;
          if (ok) perTopic[q._topicId].correct++;
        }
      });
    }

    const headerBar = `
      <div class="toolbar">
        <div>
          <h1 class="page-title" style="margin-bottom:0.15rem;">Kiểm tra tổng hợp (${mt.questions.length} câu)</h1>
          <span class="page-desc">Trộn đều 4 chuyên đề đã học</span>
        </div>
        <div class="card-actions" style="align-items:center;">
          ${!mt.submitted && mt.secondsLeft !== null ? `<span class="timer-badge" id="mixed-timer">${formatTime(mt.secondsLeft)}</span>` : ""}
          <button type="button" class="btn btn-sm" id="btn-cancel-mixed">Chọn lại đề</button>
        </div>
      </div>
    `;

    const resultBanner = mt.submitted ? `
      <div class="result-banner">
        <div class="result-score">Tổng điểm: ${totalCorrect} / ${mt.questions.length} (${Math.round((totalCorrect / mt.questions.length) * 100)}%)</div>
        <div class="breakdown-grid">
          ${DATA.theory.map((t) => {
            const b = perTopic[t.id];
            return `
              <div class="breakdown-item">
                <strong>${escapeHtml(b.title)}</strong><br/>
                <span>${b.correct} / ${b.total} đúng</span>
              </div>
            `;
          }).join("")}
        </div>
        <div class="card-actions" style="margin-top:0.85rem;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-start-mixed">Làm đề mới</button>
        </div>
      </div>
    ` : "";

    const questionsHtml = mt.questions.map((q, idx) => renderQuizCard(q, idx + 1, mt.answers[q.id] || "", mt.submitted, "mixed")).join("");

    return `
      ${headerBar}
      ${resultBanner}
      ${questionsHtml}
      ${!mt.submitted ? `
        <div class="action-bar">
          <span style="font-size:0.88rem; color: var(--muted);">Kiểm tra lại các câu điền từ trước khi nộp.</span>
          <button type="button" class="btn btn-primary" id="btn-submit-mixed">Nộp bài tổng hợp</button>
        </div>
      ` : ""}
    `;
  }

  // ---------- COMPREHENSIVE EXERCISES ----------

  function renderComprehensive() {
    const ex = DATA.comprehensive.find((e) => e.id === state.compId) || DATA.comprehensive[0];
    if (!ex) return `<div class="empty-state">Chưa có bài tập vận dụng nào.</div>`;

    const exTabs = DATA.comprehensive.map((item) => `
      <button type="button" class="chip ${item.id === ex.id ? "active" : ""}" data-comp-id="${item.id}">
        ${escapeHtml(item.label)}: ${escapeHtml(item.topicTag)}
      </button>
    `).join("");

    const questionsHtml = ex.questions.map((q) => {
      const rec = progress.comprehensive[q.id] || { value: "", checked: false, correct: false };
      const statusClass = rec.checked ? (rec.correct ? "is-correct" : "is-wrong") : "";

      let inputHtml = "";
      if (q.type === "mcq") {
        const letters = ["A", "B", "C", "D"];
        inputHtml = `
          <div class="options-list">
            ${q.options.map((opt, i) => {
              let cls = "option-btn";
              if (rec.checked) {
                if (opt === q.answer) cls += " correct";
                else if (opt === rec.value && !rec.correct) cls += " wrong";
              } else if (opt === rec.value) {
                cls += " selected";
              }
              return `
                <button type="button" class="${cls}" data-comp-mcq="${q.id}" data-option="${escapeHtml(opt)}">
                  <span class="option-letter">${letters[i]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join("")}
          </div>
        `;
      } else {
        const wc = countWords(rec.value || "");
        const over = ex.maxWords && wc > ex.maxWords;
        inputHtml = `
          <div class="fill-row">
            <input type="text" class="text-input" data-comp-fill="${q.id}" data-maxwords="${ex.maxWords || 0}" value="${escapeHtml(rec.value || "")}" placeholder="Tối đa ${ex.maxWords || 2} từ..." />
            <button type="button" class="btn btn-primary btn-sm" data-comp-check="${q.id}">Kiểm tra</button>
          </div>
          ${ex.maxWords ? `<div class="word-hint ${over ? "over" : ""}" id="wc-${q.id}">${wc}/${ex.maxWords} từ ${over ? "(vượt quá giới hạn!)" : ""}</div>` : ""}
        `;
      }

      const feedbackHtml = rec.checked ? `
        <div class="feedback ${rec.correct ? "ok" : "err"}">
          <strong>${rec.correct ? "Chính xác!" : "Chưa đúng."}</strong>
          ${!rec.correct ? ` Đáp án gợi ý: <strong>${escapeHtml(q.type === "mcq" ? q.answer : (q.displayAnswer || q.answers[0]))}</strong>.` : ""}
          <span class="explain">${escapeHtml(q.explanation)}</span>
        </div>
      ` : "";

      return `
        <div class="question-card ${statusClass}">
          <p class="q-prompt">${escapeHtml(q.prompt)}</p>
          ${inputHtml}
          ${feedbackHtml}
        </div>
      `;
    }).join("");

    return `
      <div class="page-header">
        <h1 class="page-title">Bài tập vận dụng toàn diện</h1>
        <p class="page-desc">Luyện đọc hiểu và viết câu trả lời ngắn theo đúng mẫu bức thư gửi Lana (bám sát 4 chuyên đề đã học).</p>
      </div>

      <div class="filter-group" style="margin-bottom: 1rem;">
        ${exTabs}
      </div>

      <div class="instruction-box">
        ${escapeHtml(ex.label)}: ${escapeHtml(ex.instruction)}
      </div>

      <div class="comp-layout ${state.compPinned ? "pinned" : ""}">
        <article class="passage-card">
          <div class="passage-header">
            <div>
              <strong>${escapeHtml(ex.title)}</strong>
              <span class="tag" style="margin-left:0.4rem;">${escapeHtml(ex.topicTag)}</span>
            </div>
            <button type="button" class="btn btn-sm ${state.compPinned ? "btn-primary" : ""}" id="btn-toggle-pin">
              ${state.compPinned ? "Đang ghim bài" : "Ghim bài"}
            </button>
          </div>
          <div class="passage-text">${escapeHtml(ex.passage)}</div>
        </article>

        <div>
          ${questionsHtml}
          <div class="action-bar">
            <button type="button" class="btn btn-primary btn-sm" id="btn-check-comp-all">Kiểm tra tất cả câu</button>
            <button type="button" class="btn btn-sm" id="btn-reset-comp">Làm lại bài này</button>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- EVENTS ----------

  function bindEvents() {
    const homeBtn = document.getElementById("btn-home");
    if (homeBtn) homeBtn.onclick = () => navigate("home");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.onclick = () => {
        const view = btn.dataset.view;
        const topicId = btn.dataset.topic;
        navigate(view, { topicId });
      };
    });

    document.querySelectorAll("[data-goto-topic]").forEach((btn) => {
      btn.onclick = () => navigate("topic", { topicId: btn.dataset.gotoTopic, topicTab: btn.dataset.gotoTab });
    });

    document.querySelectorAll("[data-goto-view]").forEach((btn) => {
      btn.onclick = () => navigate(btn.dataset.gotoView);
    });

    const resetAllBtn = document.getElementById("btn-reset-all");
    if (resetAllBtn) {
      resetAllBtn.onclick = () => {
        if (confirm("Xóa toàn bộ tiến độ bài tập đã lưu trên trình duyệt này?")) {
          progress.practice = {};
          progress.comprehensive = {};
          saveProgress();
          render();
        }
      };
    }

    // Topic tabs
    document.querySelectorAll("[data-topic-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.topicTab = btn.dataset.topicTab;
        render();
      };
    });

    // Vocab
    document.querySelectorAll("[data-vocab-cat]").forEach((btn) => {
      btn.onclick = () => {
        state.vocabCategory = btn.dataset.vocabCat;
        render();
      };
    });

    const toggleMeaningBtn = document.getElementById("btn-toggle-meaning");
    if (toggleMeaningBtn) {
      toggleMeaningBtn.onclick = () => {
        state.vocabHideMeaning = !state.vocabHideMeaning;
        render();
      };
    }

    document.querySelectorAll("[data-reveal-meaning]").forEach((el) => {
      el.onclick = () => {
        if (state.vocabHideMeaning) el.classList.toggle("revealed");
      };
    });

    // Practice filters & pagination
    document.querySelectorAll("[data-pfilter]").forEach((btn) => {
      btn.onclick = () => {
        state.practiceFilter = btn.dataset.pfilter;
        state.practicePage = 1;
        render();
      };
    });

    document.querySelectorAll("[data-page]").forEach((btn) => {
      btn.onclick = () => {
        const p = parseInt(btn.dataset.page, 10);
        if (!isNaN(p)) {
          state.practicePage = p;
          render();
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      };
    });

    // Practice MCQ instant check
    document.querySelectorAll("[data-practice-mcq]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.practiceMcq;
        const val = btn.dataset.option;
        const q = (DATA.exercises[state.topicId] || []).find((x) => x.id === qid);
        if (!q) return;
        progress.practice[qid] = { value: val, checked: true, correct: val === q.answer };
        saveProgress();
        render();
      };
    });

    // Practice fill input
    document.querySelectorAll("[data-practice-fill]").forEach((input) => {
      const qid = input.dataset.practiceFill;
      input.oninput = () => {
        progress.practice[qid] = { value: input.value, checked: false, correct: false };
        saveProgress();
      };
      input.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          checkPracticeFill(qid);
        }
      };
    });

    document.querySelectorAll("[data-practice-check]").forEach((btn) => {
      btn.onclick = () => checkPracticeFill(btn.dataset.practiceCheck);
    });

    const checkSetBtn = document.getElementById("btn-check-set");
    if (checkSetBtn) {
      checkSetBtn.onclick = () => {
        const filtered = getFilteredPractice(state.topicId);
        const start = (state.practicePage - 1) * PAGE_SIZE;
        filtered.slice(start, start + PAGE_SIZE).forEach((q) => {
          const rec = progress.practice[q.id] || { value: "" };
          const val = rec.value || "";
          if (val) {
            progress.practice[q.id] = {
              value: val,
              checked: true,
              correct: isQuestionCorrect(q, val)
            };
          } else {
            progress.practice[q.id] = { value: "", checked: true, correct: false };
          }
        });
        saveProgress();
        render();
      };
    }

    const resetSetBtn = document.getElementById("btn-reset-set");
    if (resetSetBtn) {
      resetSetBtn.onclick = () => {
        const filtered = getFilteredPractice(state.topicId);
        const start = (state.practicePage - 1) * PAGE_SIZE;
        filtered.slice(start, start + PAGE_SIZE).forEach((q) => {
          delete progress.practice[q.id];
        });
        saveProgress();
        render();
      };
    }

    // Mini test
    const startMiniBtn = document.getElementById("btn-start-mini");
    if (startMiniBtn) startMiniBtn.onclick = () => startMiniTest(state.topicId);

    const submitMiniBtn = document.getElementById("btn-submit-mini");
    if (submitMiniBtn) {
      submitMiniBtn.onclick = () => {
        if (state.miniTest) {
          state.miniTest.submitted = true;
          render();
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      };
    }

    // Mixed test config & actions
    document.querySelectorAll("[data-mixed-count]").forEach((btn) => {
      btn.onclick = () => {
        state.mixedConfig.count = parseInt(btn.dataset.mixedCount, 10);
        render();
      };
    });

    const chkTimer = document.getElementById("chk-mixed-timer");
    if (chkTimer) {
      chkTimer.onchange = () => {
        state.mixedConfig.timerEnabled = chkTimer.checked;
      };
    }

    const startMixedBtn = document.getElementById("btn-start-mixed");
    if (startMixedBtn) startMixedBtn.onclick = startMixedTest;

    const submitMixedBtn = document.getElementById("btn-submit-mixed");
    if (submitMixedBtn) submitMixedBtn.onclick = submitMixedTest;

    const cancelMixedBtn = document.getElementById("btn-cancel-mixed");
    if (cancelMixedBtn) {
      cancelMixedBtn.onclick = () => {
        clearMixedTimer();
        state.mixedTest = null;
        render();
      };
    }

    // Quiz MCQ & Fill (mini + mixed)
    document.querySelectorAll("[data-quiz-mcq]").forEach((btn) => {
      btn.onclick = () => {
        const scope = btn.dataset.quizScope;
        const qid = btn.dataset.quizMcq;
        const val = btn.dataset.option;
        const target = scope === "mini" ? state.miniTest : state.mixedTest;
        if (target && !target.submitted) {
          target.answers[qid] = val;
          render();
        }
      };
    });

    document.querySelectorAll("[data-quiz-fill]").forEach((input) => {
      input.oninput = () => {
        const scope = input.dataset.quizScope;
        const qid = input.dataset.quizFill;
        const target = scope === "mini" ? state.miniTest : state.mixedTest;
        if (target && !target.submitted) {
          target.answers[qid] = input.value;
        }
      };
    });

    // Comprehensive
    document.querySelectorAll("[data-comp-id]").forEach((btn) => {
      btn.onclick = () => {
        state.compId = btn.dataset.compId;
        render();
      };
    });

    const togglePinBtn = document.getElementById("btn-toggle-pin");
    if (togglePinBtn) {
      togglePinBtn.onclick = () => {
        state.compPinned = !state.compPinned;
        render();
      };
    }

    document.querySelectorAll("[data-comp-mcq]").forEach((btn) => {
      btn.onclick = () => {
        const qid = btn.dataset.compMcq;
        const val = btn.dataset.option;
        const q = findCompQuestion(qid);
        if (!q) return;
        progress.comprehensive[qid] = { value: val, checked: true, correct: val === q.answer };
        saveProgress();
        render();
      };
    });

    document.querySelectorAll("[data-comp-fill]").forEach((input) => {
      const qid = input.dataset.compFill;
      const maxWords = parseInt(input.dataset.maxwords, 10) || 0;
      input.oninput = () => {
        progress.comprehensive[qid] = { value: input.value, checked: false, correct: false };
        saveProgress();
        const hint = document.getElementById("wc-" + qid);
        if (hint && maxWords) {
          const wc = countWords(input.value);
          const over = wc > maxWords;
          hint.classList.toggle("over", over);
          hint.textContent = `${wc}/${maxWords} từ` + (over ? " (vượt quá giới hạn!)" : "");
        }
      };
      input.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          checkCompFill(qid);
        }
      };
    });

    document.querySelectorAll("[data-comp-check]").forEach((btn) => {
      btn.onclick = () => checkCompFill(btn.dataset.compCheck);
    });

    const checkCompAllBtn = document.getElementById("btn-check-comp-all");
    if (checkCompAllBtn) {
      checkCompAllBtn.onclick = () => {
        const ex = DATA.comprehensive.find((e) => e.id === state.compId);
        if (!ex) return;
        ex.questions.forEach((q) => {
          const rec = progress.comprehensive[q.id] || { value: "" };
          const val = rec.value || "";
          progress.comprehensive[q.id] = {
            value: val,
            checked: true,
            correct: isQuestionCorrect(q, val)
          };
        });
        saveProgress();
        render();
      };
    }

    const resetCompBtn = document.getElementById("btn-reset-comp");
    if (resetCompBtn) {
      resetCompBtn.onclick = () => {
        const ex = DATA.comprehensive.find((e) => e.id === state.compId);
        if (!ex) return;
        ex.questions.forEach((q) => {
          delete progress.comprehensive[q.id];
        });
        saveProgress();
        render();
      };
    }
  }

  function checkPracticeFill(qid) {
    const q = (DATA.exercises[state.topicId] || []).find((x) => x.id === qid);
    if (!q) return;
    const rec = progress.practice[qid] || { value: "" };
    progress.practice[qid] = {
      value: rec.value || "",
      checked: true,
      correct: isCorrectFill(rec.value || "", q.answers)
    };
    saveProgress();
    render();
  }

  function findCompQuestion(qid) {
    for (let i = 0; i < DATA.comprehensive.length; i++) {
      const found = DATA.comprehensive[i].questions.find((q) => q.id === qid);
      if (found) return found;
    }
    return null;
  }

  function checkCompFill(qid) {
    const q = findCompQuestion(qid);
    if (!q) return;
    const rec = progress.comprehensive[qid] || { value: "" };
    progress.comprehensive[qid] = {
      value: rec.value || "",
      checked: true,
      correct: isCorrectFill(rec.value || "", q.answers)
    };
    saveProgress();
    render();
  }

  // Initial render
  render();
})();
