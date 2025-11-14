// script.js - save codes in localStorage, allow admin add, copy, search, import/export
const STORAGE_KEY = "blue_lock_codes_v1";
const DEFAULT_CODES = [
  {code: "WELCOME100", desc: "Code de bienvenue — 100 gems"},
  {code: "FREE50", desc: "50 gems gratuit"},
];

function loadCodes() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CODES));
    return DEFAULT_CODES.slice();
  }
  try {
    return JSON.parse(raw);
  } catch(e) {
    console.error("Erreur lecture localStorage",e);
    return DEFAULT_CODES.slice();
  }
}

function saveCodes(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderCodes(filter="") {
  const list = loadCodes();
  const ul = document.getElementById("codes-list");
  ul.innerHTML = "";
  const f = filter.trim().toLowerCase();
  list.filter(c => !f || c.code.toLowerCase().includes(f) || (c.desc||"" ).toLowerCase().includes(f))
      .sort((a,b)=>a.code.localeCompare(b.code))
      .forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "code-card";
    li.innerHTML = `
      <div class="code-val">${item.code}</div>
      <div class="code-desc">${item.desc || ""}</div>
      <div class="card-actions">
        <button class="btn copy-btn" data-idx="${idx}">Copier</button>
        <button class="btn del-btn" data-idx="${idx}">Supprimer</button>
      </div>
    `;
    ul.appendChild(li);
  });
}

function addCode(code, desc) {
  if(!code) return false;
  const list = loadCodes();
  // prevent duplicates
  if(list.some(c => c.code.toLowerCase() === code.toLowerCase())) return false;
  list.push({code: code.trim(), desc: desc.trim()});
  saveCodes(list);
  renderCodes();
  return true;
}

function removeCodeAt(index) {
  const list = loadCodes();
  if(index<0 || index>=list.length) return false;
  list.splice(index,1);
  saveCodes(list);
  renderCodes();
  return true;
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderCodes();

  document.getElementById("codes-list").addEventListener("click", (e)=>{
    const btn = e.target.closest("button");
    if(!btn) return;
    const idx = parseInt(btn.getAttribute("data-idx")||"-1");
    if(btn.classList.contains("copy-btn")) {
      const list = loadCodes();
      const code = list[idx] && list[idx].code;
      if(code) {
        navigator.clipboard.writeText(code).then(()=> {
          alert("Code copié : " + code);
        });
      }
    } else if(btn.classList.contains("del-btn")) {
      // confirmation
      if(confirm("Supprimer ce code ?")) {
        removeCodeAt(idx);
      }
    }
  });

  const addBtn = document.getElementById("add-code");
  addBtn.addEventListener("click", ()=>{
    const pass = document.getElementById("admin-password").value;
    const ADMIN_PASS = "oussou2012"; // change le mot de passe dans README si tu veux
    if(pass !== ADMIN_PASS) { alert("Mot de passe admin incorrect."); return; }
    const code = document.getElementById("new-code").value.trim();
    const desc = document.getElementById("new-desc").value.trim();
    if(!code) { alert("Entrez un code."); return; }
    const ok = addCode(code, desc);
    if(!ok) alert("Le code existe déjà.");
    else {
      document.getElementById("new-code").value="";
      document.getElementById("new-desc").value="";
    }
  });

  document.getElementById("search").addEventListener("input", (e)=> {
    renderCodes(e.target.value);
  });
  document.getElementById("refresh").addEventListener("click", ()=> {
    document.getElementById("search").value="";
    renderCodes();
  });

  // export / import
  document.getElementById("export-btn").addEventListener("click", ()=>{
    const list = loadCodes();
    const blob = new Blob([JSON.stringify(list, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "codes_export.json"; a.click();
    URL.revokeObjectURL(url);
  });

  const importInput = document.getElementById("import-file");
  document.getElementById("import-btn").addEventListener("click", ()=> importInput.click());
  importInput.addEventListener("change", (ev)=> {
    const f = ev.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = ()=> {
      try {
        const data = JSON.parse(reader.result);
        if(Array.isArray(data)) {
          saveCodes(data);
          renderCodes();
          alert("Importation réussie ("+data.length+" codes).");
        } else alert("Fichier JSON invalide.");
      } catch(e) { alert("Erreur lecture du fichier."); }
    }
    reader.readAsText(f);
  });

});
