(() => {
 const params=new URLSearchParams(location.search);
 const key=params.get("course")||"semester4";
 const course=(window.TAMIL_COURSES||{})[key];
 if(!course){document.getElementById("courseTitle").textContent="பாடத்திட்டம் கிடைக்கவில்லை";return;}
 document.title=course.title+" | தமிழியல்";
 document.getElementById("courseEyebrow").textContent=course.eyebrow;
 document.getElementById("courseTitle").textContent=course.title;
 document.getElementById("courseDescription").textContent=course.description;
 document.getElementById("unitTotal").textContent=String(course.units.length).padStart(2,"0")+" அலகுகள் / கூறுகள்";
 const nav=document.getElementById("unitNav"),list=document.getElementById("lessonList"),search=document.getElementById("lessonSearch");
 let active=0;
 function renderNav(){nav.innerHTML=course.units.map((u,i)=>'<button class="unit-button '+(i===active?'active':'')+'" data-index="'+i+'"><span>'+String(i+1).padStart(2,"0")+'</span>'+u.title+'</button>').join("");}
 function renderUnit(){
  const u=course.units[active];
  document.getElementById("unitLabel").textContent=(course.sectionLabel||"அலகு")+" "+String(active+1).padStart(2,"0");
  document.getElementById("unitTitle").textContent=u.title;
  document.getElementById("unitSyllabus").textContent=u.syllabus;
  document.getElementById("unitNum").textContent=String(active+1).padStart(2,"0");
  const q=search.value.trim().toLocaleLowerCase("ta");
  const lessons=u.lessons.filter(x=>x.join(" ").toLocaleLowerCase("ta").includes(q));
  list.innerHTML=lessons.map(x=>'<article class="lesson-card"><span class="type">'+x[1]+'</span><h3>'+x[0]+'</h3><p>'+x[2]+'</p><a href="'+x[3]+'" target="_blank" rel="noopener">பாடப்பொருளைப் பார்க்க ↗</a></article>').join("");
  document.getElementById("lessonCount").textContent=lessons.length+" பாடப்பகுதிகள்";
  document.getElementById("noLessons").hidden=lessons.length>0;
 }
 nav.addEventListener("click",e=>{const b=e.target.closest("[data-index]");if(!b)return;active=Number(b.dataset.index);search.value="";renderNav();renderUnit();});
 search.addEventListener("input",renderUnit);
 renderNav();renderUnit();
})();