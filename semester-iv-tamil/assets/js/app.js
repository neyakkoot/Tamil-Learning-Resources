/* UI நடத்தை — units.js தரவைப் பயன்படுத்துகிறது */
(() => {
 const units = window.COURSE_UNITS || [];
 const syllabusList = document.getElementById("syllabusList");
 const unitMenu = document.getElementById("unitMenu");
 const resourceGrid = document.getElementById("resourceGrid");
 const search = document.getElementById("resourceSearch");
 let activeUnit = units[0];

 function renderSyllabus(){
  syllabusList.innerHTML = units.map(u => `<article class="syllabus-row"><span class="syllabus-no">${u.number}</span><div><h3>${u.title}</h3><p>${u.syllabus}</p></div></article>`).join("");
 }
 function renderMenu(){
  unitMenu.innerHTML = units.map(u => `<button class="unit-tab ${u.id===activeUnit.id?"active":""}" data-unit="${u.id}"><span>${u.number}</span>${u.short}</button>`).join("");
 }
 function renderResources(){
  const query = (search.value || "").trim().toLocaleLowerCase("ta");
  const list = activeUnit.resources.filter(r => [r.title,r.type,r.desc].join(" ").toLocaleLowerCase("ta").includes(query));
  resourceGrid.innerHTML = list.map(r => `<article class="resource-card"><span class="resource-type">${r.type}</span><h4>${r.title}</h4><p>${r.desc}</p><a href="${r.url}" target="_blank" rel="noopener">பாடப்பொருளைப் படிக்க ↗</a></article>`).join("");
  document.getElementById("resourceCount").textContent = `${list.length} வளங்கள்`;
  document.getElementById("emptyState").hidden = list.length !== 0;
 }
 function selectUnit(id){
  activeUnit = units.find(u => u.id === id) || units[0];
  document.getElementById("unitEyebrow").textContent = "UNIT " + activeUnit.number;
  document.getElementById("unitTitle").textContent = activeUnit.title;
  document.getElementById("unitDescription").textContent = activeUnit.description;
  document.getElementById("unitNumber").textContent = activeUnit.number;
  search.value = "";
  renderMenu();
  renderResources();
 }
 unitMenu.addEventListener("click", e => {
  const button = e.target.closest("[data-unit]");
  if(button) selectUnit(button.dataset.unit);
 });
 search.addEventListener("input", renderResources);
 const menuToggle = document.getElementById("menuToggle");
 const mainNav = document.getElementById("mainNav");
 menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
 mainNav.addEventListener("click", e => {if(e.target.closest("a")) mainNav.classList.remove("open")});
 renderSyllabus();
 selectUnit(activeUnit.id);
})();