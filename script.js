"use strict";
const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage diblokir: abaikan */ } },
  clear() { try { localStorage.removeItem("tl-checks"); } catch { /* abaikan */ } }
};
const setOut = (id, msg) => { $(id).textContent = msg; };

// Event log: memudahkan verifikasi aksi saat debugging test
let eventCount = 0;
function log(msg) {
  const li = document.createElement("li");
  li.textContent = msg;
  const ol = $("eventLog");
  ol.appendChild(li);
  ol.scrollTop = ol.scrollHeight;
  $("statEvents").textContent = ++eventCount;
}
$("clearLog").addEventListener("click", () => { $("eventLog").textContent = ""; });

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2500);
}

// Panel "Locator & Kode" otomatis di setiap kartu yang punya data-hint
document.querySelectorAll("[data-hint]").forEach((card) => {
  const ids = [...card.querySelectorAll("[id]")].map((el) => "#" + el.id).filter((v) => !/Error$|^#(modal|tooltipText)/.test(v));
  const d = document.createElement("details");
  d.className = "hint";
  const s = document.createElement("summary");
  s.textContent = "Locator & Kode Selenium";
  const pre = document.createElement("pre");
  pre.textContent = card.dataset.hint;
  const loc = document.createElement("div");
  loc.className = "locs";
  loc.textContent = "ID tersedia: " + ids.join("  ");
  d.append(s, loc, pre);
  card.appendChild(d);
});

// 1. Text box + validasi
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function fieldError(inputId, errId, msg) {
  $(errId).textContent = msg;
  $(inputId).setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}
$("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("fullName").value.trim(), email = $("email").value.trim();
  const okName = fieldError("fullName", "nameError", name ? "" : "Full name wajib diisi.");
  const okMail = fieldError("email", "emailError", !email ? "Email wajib diisi." : EMAIL.test(email) ? "" : "Format email tidak valid.");
  if (!okName || !okMail) { setOut("profileResult", "Submit gagal: periksa field yang salah."); log("form: validation failed"); return; }
  setOut("profileResult", `Submitted successfully — Name: ${name} | Email: ${email} | Current: ${$("currentAddress").value.trim() || "-"} | Permanent: ${$("permanentAddress").value.trim() || "-"}`);
  log("form: submitted " + email);
});
$("profileForm").addEventListener("reset", () => setTimeout(() => {
  fieldError("fullName", "nameError", ""); fieldError("email", "emailError", "");
  setOut("profileResult", "Form has been reset."); log("form: reset");
}, 0));

// 2. Checkbox, radio, dropdown
$("showChoices").addEventListener("click", () => {
  const hobbies = [...document.querySelectorAll('input[name="hobby"]:checked')].map((i) => i.value);
  const gender = document.querySelector('input[name="gender"]:checked')?.value ?? "Not selected";
  const dept = $("department").value || "Not selected";
  setOut("choiceResult", `Hobbies: ${hobbies.join(", ") || "None"} | Gender: ${gender} | Department: ${dept}`);
  log("choices: read");
});

// 3. Button actions
let clicks = 0;
$("clickMe").addEventListener("click", () => { setOut("buttonResult", `Click button clicked ${++clicks} time(s).`); log("click"); });
$("doubleClickMe").addEventListener("dblclick", () => { setOut("buttonResult", "Double click event detected."); log("double click"); });
$("rightClickMe").addEventListener("contextmenu", (e) => { e.preventDefault(); setOut("buttonResult", "Right click event detected."); log("right click"); });

// 4. Alerts
$("alertBtn").addEventListener("click", () => { window.alert("This is a sample JavaScript alert!"); setOut("alertResult", "Simple alert was accepted."); log("alert accepted"); });
$("confirmBtn").addEventListener("click", () => {
  const ok = window.confirm("Do you want to continue?");
  setOut("alertResult", ok ? "Confirmation: OK selected." : "Confirmation: Cancel selected."); log("confirm: " + ok);
});
$("promptBtn").addEventListener("click", () => {
  const v = window.prompt("Enter your name:", "Guest");
  setOut("alertResult", v === null ? "Prompt was cancelled." : `Prompt value: ${v}`); log("prompt: " + v);
});

// 5. Dynamic + explicit wait
$("showElement").addEventListener("click", () => { $("dynamicText").classList.remove("hidden"); log("dynamic: show"); });
$("hideElement").addEventListener("click", () => { $("dynamicText").classList.add("hidden"); log("dynamic: hide"); });
let enableTimer, delayTimer;
$("enableButton").addEventListener("click", () => {
  clearTimeout(enableTimer);
  const b = $("disabledButton");
  b.disabled = true; b.textContent = "Disabled button";
  enableTimer = setTimeout(() => { b.disabled = false; b.textContent = "Now enabled"; log("dynamic: button enabled"); }, 3000);
});
$("disabledButton").addEventListener("click", () => { toast("Tombol yang tadinya disabled berhasil diklik"); log("disabled button clicked"); });
$("delayBtn").addEventListener("click", () => {
  clearTimeout(delayTimer);
  $("delayedText").classList.add("hidden");
  $("loader").classList.remove("hidden");
  delayTimer = setTimeout(() => { $("loader").classList.add("hidden"); $("delayedText").classList.remove("hidden"); log("dynamic: delayed element visible"); }, 3000);
});

// 6. Date & file
$("checkDateFile").addEventListener("click", () => {
  const f = $("fileUpload").files[0];
  setOut("dateFileResult", `Date: ${$("birthDate").value || "Not selected"} | File: ${f ? `${f.name} (${f.size} bytes)` : "No file selected"}`);
  log("date/file: read");
});

// 7. Modal
let lastFocus;
const closeModal = () => { $("modal").classList.add("hidden"); lastFocus?.focus(); log("modal: closed"); };
$("openModal").addEventListener("click", () => { lastFocus = document.activeElement; $("modal").classList.remove("hidden"); $("modalClose").focus(); log("modal: opened"); });
$("modalClose").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("modal").classList.contains("hidden")) closeModal(); });

// 8. Web table
const SEED = [
  { id: 101, first: "Andi", last: "Pratama", email: "andi@example.com", age: 21, dept: "Engineering" },
  { id: 102, first: "Siti", last: "Aisyah", email: "siti@example.com", age: 22, dept: "Finance" },
  { id: 103, first: "Budi", last: "Santoso", email: "budi@example.com", age: 23, dept: "Marketing" },
  { id: 104, first: "Dewi", last: "Lestari", email: "dewi@example.com", age: 20, dept: "Quality Assurance" },
  { id: 105, first: "Rizky", last: "Ramadhan", email: "rizky@example.com", age: 24, dept: "Engineering" }
];
let rows = SEED.map((r) => ({ ...r })), nextId = 106, sort = { key: null, dir: 1 }, editing = null;
const tbody = $("employeeTable").tBodies[0];

function cell(tr, text) { const td = tr.insertCell(); td.textContent = text; return td; }
function renderTable() {
  const q = $("tableSearch").value.trim().toLowerCase();
  let list = rows.filter((r) => [r.id, r.first, r.last, r.email, r.age, r.dept].join(" ").toLowerCase().includes(q));
  if (sort.key) list = [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0) * sort.dir);
  tbody.textContent = "";
  list.forEach((r) => {
    const tr = tbody.insertRow();
    tr.id = "row-" + r.id;
    if (editing === r.id) {
      cell(tr, r.id);
      ["first", "last", "email", "age"].forEach((k) => {
        const td = tr.insertCell(), i = document.createElement("input");
        i.value = r[k]; i.id = `edit-${k}-${r.id}`; i.setAttribute("aria-label", "Edit " + k);
        if (k === "age") i.type = "number";
        td.appendChild(i);
      });
      cell(tr, r.dept);
      const td = tr.insertCell();
      td.append(btn("Save", "edit saveRow", r.id), btn("Cancel", "del cancelRow", r.id));
    } else {
      [r.id, r.first, r.last, r.email, r.age, r.dept].forEach((v) => cell(tr, v));
      const td = tr.insertCell();
      td.append(btn("Edit", "edit editRow", r.id), btn("Delete", "del deleteRow", r.id));
    }
  });
  $("tableResult").textContent = list.length ? `Showing ${list.length} of ${rows.length} records` : "No records found";
  $("statRecords").textContent = rows.length;
  document.querySelectorAll("th[data-sort]").forEach((th) => {
    th.setAttribute("aria-sort", th.dataset.sort === sort.key ? (sort.dir === 1 ? "ascending" : "descending") : "none");
  });
}
function btn(label, cls, id) {
  const b = document.createElement("button");
  b.type = "button"; b.className = cls; b.textContent = label; b.dataset.id = id;
  b.setAttribute("aria-label", `${label} row ${id}`);
  return b;
}
$("tableSearch").addEventListener("input", renderTable);
$("clearSearch").addEventListener("click", () => { $("tableSearch").value = ""; renderTable(); });
document.querySelector("#employeeTable thead").addEventListener("click", (e) => {
  const th = e.target.closest("th[data-sort]");
  if (!th) return;
  sort = { key: th.dataset.sort, dir: sort.key === th.dataset.sort ? -sort.dir : 1 };
  renderTable(); log(`table: sort ${sort.key} ${sort.dir === 1 ? "asc" : "desc"}`);
});
$("addForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const r = { id: nextId, first: $("newFirst").value.trim(), last: $("newLast").value.trim(), email: $("newEmail").value.trim(), age: Number($("newAge").value), dept: $("newDept").value };
  let msg = "";
  if (!r.first || !r.last) msg = "First name dan last name wajib diisi.";
  else if (!EMAIL.test(r.email)) msg = "Format email tidak valid.";
  else if (!(r.age >= 18 && r.age <= 65)) msg = "Age harus 18 sampai 65.";
  else if (rows.some((x) => x.email.toLowerCase() === r.email.toLowerCase())) msg = "Email sudah terdaftar.";
  $("addError").textContent = msg;
  if (msg) { log("table: add rejected"); return; }
  rows.push(r); nextId++;
  e.target.reset(); renderTable(); toast(`Record ${r.id} ditambahkan`); log("table: added " + r.id);
});
tbody.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-id]");
  if (!b) return;
  const id = Number(b.dataset.id), row = rows.find((r) => r.id === id);
  if (b.classList.contains("deleteRow")) { rows = rows.filter((r) => r.id !== id); log("table: deleted " + id); }
  else if (b.classList.contains("editRow")) { editing = id; }
  else if (b.classList.contains("cancelRow")) { editing = null; }
  else if (b.classList.contains("saveRow")) {
    const v = (k) => $(`edit-${k}-${id}`).value.trim();
    if (!v("first") || !v("last") || !EMAIL.test(v("email")) || !(Number(v("age")) >= 18)) { toast("Data edit tidak valid"); return; }
    Object.assign(row, { first: v("first"), last: v("last"), email: v("email"), age: Number(v("age")) });
    editing = null; log("table: saved " + id);
  }
  renderTable();
});

// 10. Checklist (disimpan di localStorage)
const TASKS = [
  ["Text Box & validasi", "Isi form, cek hasil submit, uji error email."],
  ["Checkbox", "Pilih lebih dari satu hobi, cek isSelected()."],
  ["Radio & Dropdown", "Pilih satu radio dan satu opsi dengan Select."],
  ["Button Actions", "Click, double click, dan right click dengan Actions."],
  ["JavaScript Alerts", "Handle alert, confirm, dan prompt."],
  ["Dynamic Elements", "Explicit wait untuk elemen 3 detik."],
  ["Date Picker & Upload", "Isi tanggal dan upload file lokal."],
  ["Hover & Modal", "moveToElement, buka dan tutup modal."],
  ["Web Table", "Search, sort, add, edit, delete, baca cell."],
  ["Links & Window Handle", "Ambil href dan pindah tab."]
];
const checks = store.get("tl-checks", []);
const list = $("checklist");
TASKS.forEach(([title, desc], i) => {
  const label = document.createElement("label"), input = document.createElement("input"), span = document.createElement("span");
  label.className = "task"; input.type = "checkbox"; input.className = "practiceCheck"; input.id = "task" + (i + 1);
  input.checked = !!checks[i];
  const strong = document.createElement("strong"), small = document.createElement("small");
  strong.textContent = `${String(i + 1).padStart(2, "0")}. ${title}`; small.textContent = desc;
  span.append(strong, small); label.append(input, span); list.appendChild(label);
});
function updateProgress() {
  const boxes = [...document.querySelectorAll(".practiceCheck")], done = boxes.filter((b) => b.checked).length;
  const pct = Math.round((done / boxes.length) * 100);
  $("progressLabel").textContent = `${done} dari ${boxes.length} selesai`;
  $("progressBar").style.width = pct + "%";
  $("statProgress").textContent = pct + "%";
  store.set("tl-checks", boxes.map((b) => b.checked));
}
list.addEventListener("change", updateProgress);

// Reset semua state
$("resetAll").addEventListener("click", () => {
  rows = SEED.map((r) => ({ ...r })); nextId = 106; sort = { key: null, dir: 1 }; editing = null;
  $("tableSearch").value = "";
  document.querySelectorAll("input[type=checkbox],input[type=radio]").forEach((i) => { i.checked = false; });
  document.querySelectorAll("form").forEach((f) => f.reset());
  ["dynamicText", "delayedText", "loader"].forEach((id) => $(id).classList.add("hidden"));
  clearTimeout(enableTimer); clearTimeout(delayTimer);
  $("disabledButton").disabled = true; $("disabledButton").textContent = "Disabled button";
  $("modal").classList.add("hidden"); clicks = 0;
  document.querySelectorAll("output").forEach((o) => { o.textContent = "Menunggu aksi..."; });
  store.clear(); renderTable(); updateProgress(); toast("State direset"); log("reset all");
});

// Navigasi aktif mengikuti scroll
const links = [...document.querySelectorAll("#sideNav a")];
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-20% 0px -70% 0px" });
  links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
}

renderTable();
updateProgress();

// Tinggi header sticky dipakai agar target anchor tidak tertutup
const introEl = document.getElementById("top");
const syncIntro = () => document.documentElement.style.setProperty("--intro-h", getComputedStyle(introEl).position === "sticky" ? introEl.offsetHeight + "px" : "0px");
if ("ResizeObserver" in window) new ResizeObserver(syncIntro).observe(introEl);
syncIntro();
