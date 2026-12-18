const KEY="tfn-main-workspace-v3";
const roles={
 "Startup Enthusiast":{short:"Enthusiast",initials:"SE",theme:"sand",tagline:"Find your people. Follow what is being built.",nav:[["home","Home","⌂"],["discover","Explore ecosystem","⌕"],["social","Community feed","▤"],["communities","Communities","◎"],["events","Events","▦"],["messages","Inbox","✉"]]},
 "Founder":{short:"Founder",initials:"FO",theme:"peach",tagline:"Your company is the mission. Your ecosystem is the advantage.",nav:[["home","Founder overview","⌂"],["startup","My startup","◈"],["connect","Network & intros","↗"],["match","Find collaborators","♡"],["launchpad","Launchpad","✧"],["opportunities","Opportunities","✳"],["tools","Founder toolkit","⌘"],["social","Founder feed","▤"],["communities","Communities","◎"],["events","Events & calendar","▦"],["messages","Messages","✉"]]},
 "Investor / VC":{short:"Investor",initials:"VC",theme:"sage",tagline:"Discover differentiated founders and stay close to emerging markets.",nav:[["home","Investor overview","⌂"],["dealflow","Dealflow","◈"],["discover","Discover founders","⌕"],["portfolio","Portfolio","▥"],["connect","Founder network","↗"],["opportunities","Open calls","✳"],["events","Events & meetings","▦"],["social","Market conversations","▤"],["messages","Messages","✉"]]},
 "Incubator":{short:"Incubator",initials:"IN",theme:"lilac",tagline:"Build a stronger pipeline. Help more startups move forward.",nav:[["home","Program overview","⌂"],["applications","Applications","▤"],["portfolio","Startup portfolio","◈"],["programs","Programs & cohorts","▦"],["mentors","Mentor network","↗"],["events","Events","▣"],["communities","Communities","◎"],["opportunities","Open opportunities","✳"],["messages","Messages","✉"]]},
 "E-Cell":{short:"E-Cell",initials:"EC",theme:"lilac",tagline:"Turn campus energy into real ventures and founder journeys.",nav:[["home","Campus overview","⌂"],["teams","Startup teams","◈"],["competitions","Challenges","✳"],["events","Campus events","▦"],["communities","Campus community","◎"],["opportunities","Opportunities","↗"],["partners","Industry partners","◇"],["messages","Messages","✉"]]},
 "Organization":{short:"Organization",initials:"OR",theme:"blue",tagline:"Bring your people, programs and ecosystem presence together.",nav:[["home","Organization overview","⌂"],["organization","Organization profile","◇"],["people","People & members","♧"],["opportunities","Jobs & opportunities","✳"],["events","Events","▦"],["partnerships","Partnerships","↗"],["communities","Communities","◎"],["messages","Messages","✉"]]},
 "Professional / Service Provider":{short:"Professional",initials:"PR",theme:"blue",tagline:"Make your expertise discoverable. Find meaningful work.",nav:[["home","Professional overview","⌂"],["profile","Professional profile","◉"],["services","My services","◇"],["leads","Enquiries & leads","↗"],["discover","Discover ecosystem","⌕"],["opportunities","Jobs & projects","✳"],["events","Events","▦"],["messages","Messages","✉"]]},
 "TFN Admin":{short:"Admin",initials:"AD",theme:"dark",tagline:"Protect trust, quality and the health of the ecosystem.",nav:[["home","Admin overview","⌂"],["approvals","Role approvals","✓"],["moderation","Moderation queue","⚑"],["people","Members","♧"],["organizations","Organizations","◇"],["events","Events oversight","▦"],["analytics","Platform analytics","▥"],["settings","Platform settings","⚙"]]}
};
let liveStartups=[];
let clipPreviews=[],pendingClipUrl="";
let people=[
 {id:"p1",name:"Maya Kapoor",role:"Partner · Northstar Ventures",kind:"Investor",place:"Mumbai",bio:"Backing ambitious founders across fintech, consumer and climate.",tags:["Early-stage","Fintech","Climate"],mutual:12,initials:"MK"},
 {id:"p2",name:"Aarav Mehta",role:"Founder · OrbitPay",kind:"Founder",place:"Bengaluru",bio:"Building simple financial infrastructure for India's small businesses.",tags:["B2B SaaS","Fintech","Payments"],mutual:8,initials:"AM"},
 {id:"p3",name:"Isha Verma",role:"Founder · TerraLoop",kind:"Founder",place:"Delhi",bio:"Making circular supply chains work at the scale of our cities.",tags:["ClimateTech","Impact","Circularity"],mutual:6,initials:"IV"},
 {id:"p4",name:"Kabir Shah",role:"Program Director · AIC Launchpad",kind:"Incubator",place:"Pune",bio:"Helping early teams move from prototype to their first customers.",tags:["Incubator","DeepTech","Programs"],mutual:16,initials:"KS"},
 {id:"p5",name:"Rhea Nair",role:"Talent Partner · BuildWorks",kind:"Professional",place:"Remote",bio:"Connecting excellent product and engineering talent with ambitious teams.",tags:["Talent","Hiring","Product"],mutual:4,initials:"RN"},
 {id:"p6",name:"Devansh Rao",role:"Community Lead · E-Cell Network",kind:"E-Cell",place:"Jaipur",bio:"Building founder communities and campus-to-company pathways.",tags:["E-Cell","Community","Campus"],mutual:9,initials:"DR"},
 {id:"p7",name:"Nikhil Sethi",role:"Startup enthusiast · Community member",kind:"Startup Enthusiast",place:"Lucknow",bio:"Curious about startups, product thinking and the people building the future.",tags:["Startup curious","Product","Community"],mutual:3,initials:"NS"}
];
const demoPeople=people.slice();
const seedPosts=[
 {id:"s1",name:"Aarav Mehta",role:"Founder · OrbitPay",time:"18 min ago",text:"Your first 10 customers are not a growth problem. They are a listening opportunity. Sit with them, understand the workflow, and build what removes friction.",tags:["Founders","Building in public"],likes:38,comments:12,liked:false,saved:false},
 {id:"s2",name:"Maya Kapoor",role:"Partner · Northstar Ventures",time:"1 hr ago",text:"What is one metric you wish more seed-stage founders tracked before raising? For me, it is activation by cohort, not just total sign-ups.",tags:["Fundraising","Startups"],likes:64,comments:21,liked:false,saved:false},
 {id:"s3",name:"Devansh Rao",role:"Community Lead · E-Cell Network",time:"3 hrs ago",text:"We are opening our next founder circle to climate-tech and deep-tech teams. Small group, honest conversations, and useful introductions.",tags:["Community","DeepTech"],likes:27,comments:8,liked:false,saved:false}
];
const startups=[
 {id:"st1",name:"OrbitPay",category:"Fintech · B2B SaaS",description:"Simplifying payments and cash flow for India's small businesses.",stage:"Seed",location:"Bengaluru",founder:"Aarav Mehta",mark:"O",tone:"apricot",tags:["Fintech","SMB","Payments"]},
 {id:"st2",name:"TerraLoop",category:"ClimateTech · Circular economy",description:"Making circular supply chains work at city scale.",stage:"Pre-seed",location:"Delhi",founder:"Isha Verma",mark:"T",tone:"sage",tags:["Climate","Impact","Circularity"]},
 {id:"st3",name:"MediRoute",category:"HealthTech · Access",description:"Connecting local clinics with smarter diagnostic workflows.",stage:"Bootstrapped",location:"Lucknow",founder:"Naman S.",mark:"M",tone:"rose",tags:["Health","Access","SaaS"]},
 {id:"st4",name:"Fieldnote",category:"AgriTech · AI",description:"Actionable farm insights for a more resilient food system.",stage:"MVP",location:"Pune",founder:"Sana K.",mark:"F",tone:"lilac",tags:["AgriTech","AI","Climate"]}
];
let communities=[
 {id:"c1",name:"Your Startup Is Cooked",members:"3.5k",desc:"No-fluff conversations about the messy reality of building.",topic:"Founders",art:"YSIC",tone:"peach"},
 {id:"c2",name:"The Cap Table",members:"1.2k",desc:"Fundraising, term sheets, ownership and investor conversations.",topic:"Fundraising",art:"TC",tone:"lilac"},
 {id:"c3",name:"AI Economy",members:"980",desc:"Builders exploring applied AI, agents and new business models.",topic:"AI & Tech",art:"AI",tone:"mint"},
 {id:"c4",name:"FoundHers",members:"760",desc:"A supportive space for women building and backing companies.",topic:"Founders",art:"FH",tone:"rose"}
];
const demoCommunities=communities.slice();
let events=[
 {id:"e1",day:"22",month:"DEC",title:"The Founder Room: Building your first GTM engine",type:"Online",location:"Virtual",host:"TFN Community",time:"6:00 PM IST",attendees:128,capacity:200,tag:"Founder learning",price:"Free"},
 {id:"e2",day:"08",month:"JAN",title:"Capital Connect: Investor office hours",type:"In person",location:"Bengaluru",host:"Northstar Ventures",time:"11:00 AM IST",attendees:42,capacity:60,tag:"Networking",price:"Free"},
 {id:"e3",day:"17",month:"JAN",title:"Campus to Company: E-Cell Summit",type:"Hybrid",location:"Lucknow",host:"University Innovation Network",time:"10:00 AM IST",attendees:210,capacity:300,tag:"Ecosystem",price:"₹299"}
];
const demoEvents=events.slice();
let opportunities=[
 {id:"o1",kind:"Hiring",title:"Founding Product Designer",org:"OrbitPay",location:"Bengaluru · Hybrid",desc:"Work directly with the founding team to shape a new financial product.",tags:["Full-time","0–2 years"],posted:"2 days ago"},
 {id:"o2",kind:"Funding",title:"Pre-seed applications open",org:"Northstar Ventures",location:"India · Remote",desc:"Backing ambitious teams across fintech, climate and consumer.",tags:["Pre-seed","₹25L–₹2Cr"],posted:"4 days ago"},
 {id:"o3",kind:"Program",title:"DeepTech Founder Fellowship",org:"AIC Launchpad",location:"Pune · Hybrid",desc:"A 6-week support program for research-led teams preparing to pilot.",tags:["Cohort","Applications open"],posted:"1 week ago"},
 {id:"o4",kind:"Collaboration",title:"Looking for a growth partner",org:"TerraLoop",location:"Delhi · Flexible",desc:"Seeking a hands-on growth collaborator for a circular economy venture.",tags:["Collaboration","ClimateTech"],posted:"1 week ago"}
];
const demoOpportunities=opportunities.slice();
const matches=[
 {id:"m1",name:"Ananya S.",role:"Founder · HealthTech",location:"Bengaluru",bio:"Building accessible diagnostics. Loves long walks, books and conversations about big ideas.",tags:["Founder","HealthTech","Travel"],modes:["romantic","professional"],initials:"AS"},
 {id:"m2",name:"Rohan M.",role:"Product Lead · SaaS",location:"Mumbai",bio:"Curious by default. Building products by day, finding new coffee spots by weekend.",tags:["Product","SaaS","Music"],modes:["romantic"],initials:"RM"},
 {id:"m3",name:"Sana R.",role:"Investor · Consumer",location:"Delhi",bio:"Optimistic about people who build with empathy. Always up for a museum or a founder story.",tags:["Investor","Consumer","Art"],modes:["professional"],initials:"SR"},
 {id:"m4",name:"Neil D.",role:"Founder · ClimateTech",location:"Pune",bio:"Working on a cleaner supply chain. Outside work: cycling, cooking and live music.",tags:["Founder","ClimateTech","Cycling"],modes:["professional"],initials:"ND"}
];
const defaultConversations=[
 {id:"ch1",name:"Maya Kapoor",context:"professional",preview:"Would love to learn more about your current thesis.",time:"10:42 AM",initials:"MK",messages:[{from:"them",text:"Hey! I came across your profile through the founder network."},{from:"me",text:"Great to connect. What are you exploring currently?"},{from:"them",text:"Would love to learn more about your current thesis."}]},
 {id:"ch2",name:"Kabir Shah",context:"professional",preview:"Sharing the event brief here.",time:"Yesterday",initials:"KS",messages:[{from:"them",text:"Sharing the event brief here."}]},
 {id:"ch3",name:"Isha Verma",context:"social",preview:"Thanks for the introduction!",time:"Mon",initials:"IV",messages:[{from:"them",text:"Thanks for the introduction!"}]},
 {id:"ch4",name:"Ananya S.",context:"dating",preview:"That café sounds lovely.",time:"Mon",initials:"AS",messages:[{from:"them",text:"That café sounds lovely."}]}
];
const defaults={
 profile:{name:"Aarav Mehta",headline:"Founder at OrbitPay | Building financial infrastructure",role:"Founder",location:"Bengaluru, India",about:"Building simple financial products for small businesses. Interested in fintech, distribution and meeting people who build with intent.",company:"OrbitPay",website:""},
 activeRole:"Founder",posts:seedPosts,connections:[],follows:[],joined:["c1"],rsvps:["e1"],saved:[],applied:[],conversations:defaultConversations,activeChat:"ch1",inboxTab:"all",matchMode:"professional",datingEnabled:false,search:"",filters:{discover:"All",event:"All",opportunity:"All"},privacy:{profile:"members",attendance:false,requests:true},notify:{connections:true,events:true,opportunities:true,community:true,email:false},tools:{cash:7200000,burn:1200000,team:8},customEvents:[],customOpportunities:[],customCommunities:[],customStartups:[],roleRequests:[],auditLog:[],postComments:{},matchLikes:[],checkedInEvents:[],eventWaitlists:[],applicationSubmissions:[],blockedMembers:[],blockedMemberIds:[],reportedThreads:[],notifications:[],notificationPreferences:null,datingProfile:null,datingCandidates:[],datingMatches:[],moderationReports:[]
};
let state=loadState(), view="home",toastTimer;
state.matchPasses=Array.isArray(state.matchPasses)?state.matchPasses:[];
function loadState(){try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");if(!x||typeof x!=="object")return structuredClone(defaults);const s={...defaults,...x};s.profile={...defaults.profile,...(x.profile||{})};for(const k of ["posts","connections","follows","joined","rsvps","saved","applied","conversations","customEvents","customOpportunities","customCommunities","customStartups","roleRequests","auditLog","matchLikes","checkedInEvents","eventWaitlists","applicationSubmissions","blockedMembers","blockedMemberIds","reportedThreads","notifications","datingCandidates","datingMatches","moderationReports"])s[k]=Array.isArray(x[k])?x[k].slice(0,500):structuredClone(defaults[k]);s.postComments=x.postComments&&typeof x.postComments==="object"?x.postComments:{};s.filters={...defaults.filters,...(x.filters||{})};s.privacy={...defaults.privacy,...(x.privacy||{})};s.notify={...defaults.notify,...(x.notify||{})};s.tools={...defaults.tools,...(x.tools||{})};if(s.privacy.profile==="network")s.privacy.profile="members";if(!roles[s.activeRole])s.activeRole="Startup Enthusiast";return s;}catch{return structuredClone(defaults);}}
function save(){try{if(state.liveMode)return;localStorage.setItem(KEY,JSON.stringify(state));}catch{toast("Browser storage is unavailable.");}}
function esc(v=""){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function ini(v="TFN"){return v.trim().split(/\s+/).filter(Boolean).map(x=>x[0]).slice(0,2).join("").toUpperCase();}
function avatar(name,cls=""){return `<span class="avatar ${cls}">${esc(ini(name))}</span>`;}
function toast(m){const e=document.querySelector("#toast");if(!e)return;e.textContent=m;e.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove("show"),2500);}
function chip(t,c=""){return `<span class="chip ${c}">${esc(t)}</span>`;}
function metric(a,b,c){return `<article class="metric-card"><span>${esc(a)}</span><strong>${esc(b)}</strong><small>${esc(c)}</small></article>`;}
function heading(k,t,d,a=""){return `<div class="page-heading"><div><div class="eyebrow">${esc(k)}</div><h1>${t}</h1><p>${d}</p></div><div class="heading-actions">${a}</div></div>`;}
function btn(t,a,c="btn btn-primary",extra=""){return `<button class="${c}" data-action="${a}" ${extra}>${t}</button>`;}
function section(t,d="",a=""){return `<div class="section-title"><div><h2>${t}</h2>${d?`<p>${d}</p>`:""}</div>${a}</div>`;}
function setView(v){view=v;save();render();window.scrollTo({top:0,behavior:"smooth"});}
function active(){return roles[state.activeRole];}
function renderSidebar(){const r=active();return `<aside class="sidebar"><button class="brand" data-view="home" aria-label="The Founder Nation home"><img class="brand-logo" src="./assets/tfn-logo.webp" alt="The Founder Nation"></button><button class="workspace-switcher" data-action="role-switch"><span class="workspace-avatar ${r.theme}">${r.initials}</span><span><small>ACTIVE WORKSPACE</small><b>${esc(r.short)} workspace</b></span><span class="switch-caret">⌄</span></button><nav class="sidebar-nav" aria-label="Workspace navigation">${r.nav.map(([id,label,icon])=>`<button class="nav-item ${view===id?"active":""}" data-view="${id}"><span class="nav-icon">${icon}</span><span>${esc(label)}</span>${id==="messages"?'<i class="nav-pip"></i>':""}</button>`).join("")}</nav><div class="sidebar-bottom"><div class="sidebar-prompt"><span>✦</span><div><b>Built for your next move.</b><small>Meet people who help you move forward.</small></div></div><button class="profile-switch" data-view="profile">${avatar(state.profile.name,"avatar-small")}<span><b>${esc(state.profile.name)}</b><small>${esc(state.activeRole)}</small></span><span class="dots">•••</span></button><div class="sidebar-legal">About TFN · Guidelines · Privacy<br>© 2026 The Founder Nation</div></div></aside>`;}
function renderTop(){
 const unread=(state.notifications||[]).filter(item=>!item.read_at).length;
 const notificationLabel=unread?("Notifications, "+unread+" unread"):"Notifications";
 return `<header class="topbar"><button type="button" class="mobile-brand" data-view="home" aria-label="The Founder Nation home"><img class="brand-logo brand-logo-compact" src="./assets/tfn-logo.webp" alt="The Founder Nation"></button><form class="search-bar" id="search-form"><span>⌕</span><input name="q" aria-label="Search" placeholder="Search people, startups, opportunities…" value="${esc(state.search)}"><kbd>⌘ K</kbd></form><div class="top-actions"><button type="button" class="demo-pill" aria-haspopup="dialog" aria-label="Open TFN account">PREVIEW · LOCAL DATA</button><button class="icon-btn" data-view="ask" aria-label="Ask TFN">?</button><button class="icon-btn notification-trigger" data-action="notifications" aria-label="${notificationLabel}">♧<i></i>${unread?`<span class="notification-count">${unread>9?"9+":unread}</span>`:""}</button><button class="top-avatar" data-view="profile">${avatar(state.profile.name,"avatar-small")}</button></div></header>`;
}
function renderRight(){return `<aside class="right-rail"><div class="rail-intro"><span class="eyebrow">YOUR TFN SPACE</span><button class="text-link" data-view="profile">View profile ↗</button></div><section class="mini-profile panel"><div class="mini-cover ${active().theme}"></div><div class="mini-profile-body">${avatar(state.profile.name,"avatar-large")}<b>${esc(state.profile.name)}</b><span>${esc(state.profile.headline)}</span><div class="completion"><div><span>Profile strength</span><b>78%</b></div><i><em></em></i></div><button class="text-link" data-view="profile">Complete your profile →</button></div></section><section class="rail-section">${section("Coming up","Your next reason to connect",`<button class="text-link" data-view="events">See all</button>`)}<button class="rail-event panel" data-action="event-detail" data-id="e1"><span class="date-block"><b>22</b><small>DEC</small></span><span><b>The Founder Room: Building your first GTM engine</b><small>6:00 PM IST · Online</small></span></button></section><section class="rail-section">${section("People to know","Suggested for your network",`<button class="text-link" data-view="discover">Explore</button>`)}${people.slice(0,3).map(p=>`<div class="rail-person">${avatar(p.name,"avatar-small")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span><button class="round-add" data-action="connect" data-id="${p.id}">${state.connections.includes(p.id)?"✓":"＋"}</button></div>`).join("")}</section><div class="rail-footer">Your network is only as strong as the trust within it.</div></aside>`;}
function renderShell(content){return `<div class="app-shell">${renderSidebar()}<main class="main-column">${renderTop()}<section class="page-content">${content}</section><nav class="mobile-nav" aria-label="Mobile navigation">${[["home","⌂","Home"],["discover","⌕","Explore"],["connect","↗","Connect"],["messages","✉","Inbox"],["profile","◯","Me"]].map(([id,ic,l])=>`<button class="${view===id?"active":""}" data-view="${id}"><span>${ic}</span><small>${l}</small></button>`).join("")}<button data-action="role-switch"><span>☰</span><small>More</small></button></nav></main>${renderRight()}</div><div id="toast" class="toast" role="status" aria-live="polite"></div><div id="modal-root"></div>`;}
function renderRoleDashboardExtra(){
 const r=state.activeRole;
 if(r==="Founder")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">FOUNDER TOOL</span><h3>Runway snapshot</h3><div class="runway-value"><strong>${months()}</strong><span>estimated runway</span></div><div class="mini-progress"><i style="width:62%"></i></div><button class="text-link" data-view="tools">Open founder toolkit →</button></section><section class="panel widget-card"><span class="eyebrow">YOUR STARTUP</span><h3>${esc(state.profile.company||"Your company")}</h3><p>Keep your startup story, traction and hiring needs up to date.</p><button class="text-link" data-view="startup">Manage startup profile →</button></section></div>`;
 if(r==="Investor / VC")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">DEALFLOW SNAPSHOT</span><h3>Signals worth reviewing</h3><div class="signal-row"><b>12</b><span>new founder profiles matching your interests</span></div><div class="signal-row"><b>04</b><span>new investment opportunities this week</span></div><button class="text-link" data-view="dealflow">Review dealflow →</button></section><section class="panel widget-card"><span class="eyebrow">PORTFOLIO PULSE</span><h3>Stay close to your companies</h3><div class="signal-row"><b>02</b><span>portfolio updates waiting to review</span></div><button class="text-link" data-view="portfolio">Open portfolio →</button></section></div>`;
 if(r==="Incubator")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">COHORT PROGRESS</span><h3>Winter cohort · Week 3</h3><div class="runway-value"><strong>72%</strong><span>milestone completion</span></div><div class="mini-progress"><i style="width:72%"></i></div><button class="text-link" data-view="programs">Manage cohorts →</button></section><section class="panel widget-card"><span class="eyebrow">APPLICATION REVIEW</span><h3>Review queue</h3><div class="signal-row"><b>38</b><span>applications received</span></div><button class="text-link" data-view="applications">Open applications →</button></section></div>`;
 if(r==="E-Cell")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">CAMPUS INNOVATION</span><h3>From idea to prototype</h3><div class="signal-row"><b>18</b><span>student startup teams</span></div><button class="text-link" data-view="teams">Explore teams →</button></section><section class="panel widget-card"><span class="eyebrow">NEXT CAMPUS MOMENT</span><h3>E-Summit planning board</h3><p>Coordinate speakers, partners, sessions and registrations.</p><button class="text-link" data-view="events">Open event workspace →</button></section></div>`;
 if(r==="Organization")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">ORG HEALTH</span><h3>Your organization at a glance</h3><div class="signal-row"><b>42</b><span>team members</span></div><button class="text-link" data-view="organization">Manage organization →</button></section><section class="panel widget-card"><span class="eyebrow">OPEN POSITIONS</span><h3>Reach the right people</h3><div class="signal-row"><b>08</b><span>opportunities currently published</span></div><button class="text-link" data-view="opportunities">Manage opportunities →</button></section></div>`;
 if(r==="Professional / Service Provider")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">YOUR PROFESSIONAL BRAND</span><h3>Make your expertise easy to trust.</h3><p>A clear service description, proof of work and availability help founders understand how you can help.</p><button class="text-link" data-view="services">Manage services →</button></section><section class="panel widget-card"><span class="eyebrow">INCOMING INTEREST</span><h3>Enquiries to respond to</h3><div class="signal-row"><b>02</b><span>new enquiries from startup teams</span></div><button class="text-link" data-view="leads">Review enquiries →</button></section></div>`;
 if(r==="TFN Admin")return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">TRUST & SAFETY</span><h3>Review what needs attention.</h3><div class="signal-row"><b>24</b><span>role and organization applications</span></div><button class="text-link" data-view="approvals">Open review queue →</button></section><section class="panel widget-card"><span class="eyebrow">PLATFORM QUALITY</span><h3>Keep the ecosystem healthy.</h3><div class="signal-row"><b>07</b><span>content reports awaiting review</span></div><button class="text-link" data-view="moderation">Moderation queue →</button></section></div>`;
 return `<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">YOUR NEXT DISCOVERY</span><h3>Follow the people building what comes next.</h3><p>Find founders, ideas, investor perspectives and opportunities across the startup ecosystem.</p><button class="text-link" data-view="discover">Explore ecosystem →</button></section><section class="panel widget-card"><span class="eyebrow">JOIN A CONVERSATION</span><h3>Your Startup Is Cooked</h3><p>A candid community for the wins, mistakes and messy middle of building.</p><button class="text-link" data-view="communities">Explore communities →</button></section></div>`;
}
function months(){const b=Number(state.tools.burn)||0,c=Number(state.tools.cash)||0;return b>0?(c/b).toFixed(1)+" mo":"—";}
function postCard(p){return `<article class="post-card panel"><div class="post-head">${avatar(p.name)}<div class="post-author"><b>${esc(p.name)} ${chip("✓","verified")}</b><small>${esc(p.role)} · ${esc(p.time)}</small></div><button class="more-icon" data-action="post-menu" data-id="${p.id}">•••</button></div>${p.mediaUrl?`<video class="post-video" src="${esc(p.mediaUrl)}" controls playsinline preload="metadata" aria-label="Clip shared by ${esc(p.name)}"></video>`:""}<p class="post-copy">${esc(p.text)}</p><div class="post-tags">${p.tags.map(t=>chip("#"+t,"tag-chip")).join("")}</div><div class="post-stats"><span>${p.likes} appreciations</span><span>${p.comments} comments</span></div><div class="post-actions"><button class="${p.liked?"selected":""}" data-action="like" data-id="${p.id}">♡ <span>${p.liked?"Appreciated":"Appreciate"}</span></button><button data-action="comment" data-id="${p.id}">▢ <span>Comment</span></button><button data-action="share" data-id="${p.id}">↗ <span>Share</span></button><button class="${p.saved?"selected":""}" data-action="save-post" data-id="${p.id}">♧ <span>${p.saved?"Saved":"Save"}</span></button></div><form class="inline-comment" data-form="comment" data-id="${p.id}" hidden><input name="comment" maxlength="400" placeholder="Add a thoughtful comment…" required><button class="btn btn-dark btn-small">Send</button></form></article>`;}
function posts(limit=3){
 const mode=state.feedTab||"for-you";
 let items=(state.posts||[]).slice();
 if(mode==="following")items=items.filter(post=>(state.follows||[]).includes(post.authorId));
 if(mode==="for-you")items.sort((left,right)=>Number((state.follows||[]).includes(right.authorId))-Number((state.follows||[]).includes(left.authorId)));
 const feed=items.slice(0,limit);
 if(!feed.length){
  const message=mode==="following"?"Follow founders and builders to bring their posts into this feed.":"No posts here yet. Start a conversation with the community.";
  return '<div class="empty-state panel"><span class="empty-icon">✳</span><h3>Your feed is ready for good ideas.</h3><p>'+esc(message)+'</p></div>';
 }
 return '<div class="post-list">'+feed.map(postCard).join("")+'</div>';
}
function renderMotionRail(){
 const stories=[
  {name:"Kampus Production",role:"Startup Office",title:"The small-team energy behind big ideas",tags:"BUILDING · TEAMWORK",poster:"https://images.pexels.com/videos/7413784/free-video-7413784.jpg?auto=compress&cs=tinysrgb&w=720",url:"https://www.pexels.com/video/man-presenting-a-proposal-7413784/",tint:"peach"},
  {name:"RDNE Stock project",role:"Founder Stories",title:"Pitching the idea that changed everything",tags:"PITCH · 01:14",poster:"https://images.pexels.com/videos/7414118/free-video-7414118.jpg?auto=compress&cs=tinysrgb&w=720",url:"https://www.pexels.com/video/man-pitching-a-business-idea-7414118/",tint:"violet"},
  {name:"Pavel Danilyuk",role:"Work in Progress",title:"A fresh perspective starts at the same table",tags:"COLLABORATION · 00:06",poster:"https://images.pexels.com/videos/8003413/free-video-8003413.jpg?auto=compress&cs=tinysrgb&w=720",url:"https://www.pexels.com/video/people-busy-working-8003413/",tint:"blue"}
 ];
 const memberCards=(state.posts||[]).filter(clip=>clip.mediaUrl).map(clip=>'<article class="motion-card motion-card-member"><video src="'+esc(clip.mediaUrl)+'" controls playsinline preload="metadata"></video><span class="motion-tag">TFN MEMBER STORY</span><div class="motion-overlay"><small>'+esc(clip.name)+' · '+esc(clip.role)+'</small><strong>'+esc(clip.text)+'</strong><span class="motion-meta">SHARED ON TFN</span></div></article>').join("");
 const localCards=clipPreviews.map(clip=>'<article class="motion-card motion-card-local"><video src="'+esc(clip.src)+'" muted autoplay loop playsinline preload="metadata"></video><span class="motion-tag">YOUR PREVIEW</span><div class="motion-overlay"><span class="motion-play">▶</span><small>'+esc(clip.name)+'</small><strong>'+esc(clip.caption||"A new story from your workspace")+'</strong><span class="motion-meta">ONLY VISIBLE IN THIS BROWSER</span></div></article>').join("");
 const featuredCards=stories.map(story=>'<a class="motion-card '+esc(story.tint)+'" href="'+esc(story.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Watch '+esc(story.title)+' on Pexels"><img src="'+esc(story.poster)+'" alt="" loading="lazy"><span class="motion-tag">'+esc(story.tags)+'</span><div class="motion-overlay"><span class="motion-play">▶</span><small>'+esc(story.name)+' · '+esc(story.role)+'</small><strong>'+esc(story.title)+'</strong><span class="motion-meta">WATCH STORY ↗</span></div></a>').join("");
 return '<section class="motion-section"><div class="motion-heading"><div><span class="eyebrow">TFN · STORIES FROM THE WORK</span><h2>See what builders are making.</h2><p>Short, honest moments from inside the startup journey.</p></div><button class="btn btn-dark motion-upload" data-action="upload-clip">＋ Add your clip</button></div><div class="motion-track">'+memberCards+localCards+featuredCards+'<button class="motion-add-card" data-action="upload-clip"><span>＋</span><b>Your story belongs here</b><small>Share a quick clip with the community</small><em>Upload a video →</em></button></div><p class="motion-caption">Stock story previews from <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">Pexels</a>. Member uploads stay in this browser preview until TFN video storage is connected.</p></section>';
}
function openClipComposer(){
 pendingClipUrl="";
 modal("Add a builder clip",'<p class="clip-storage-note"><b>Bring the work to life.</b><span>Choose a clip. Sign in to share it with TFN members, or preview it in this browser.</span></p><label class="field-label">Story caption<textarea name="caption" rows="2" maxlength="140" placeholder="What is happening in this clip?"></textarea></label><label class="field-label">Choose a video<input id="clip-file" name="clip" type="file" accept="video/mp4,video/webm,video/quicktime" required></label><div id="clip-upload-preview" class="clip-upload-preview"><span>Your video preview will appear here</span></div><p class="small-note">MP4, WebM or MOV · up to 50 MB.</p>',state.liveMode?"Publish clip":"Preview clip","clip-upload-form");
}
function renderHome(){
 if(state.liveMode){
  const metrics=[
   ["Discoverable members",String(people.length),"profiles available to your account"],
   ["Your connections",String((state.connections||[]).length),"accepted relationships"],
   ["Published events",String(events.length),"events visible to you"],
   ["Opportunities",String(opportunities.length),"open listings visible to you"]
  ];
  return heading(active().short.toUpperCase()+" · YOUR WORKSPACE","Good to see you, "+esc(state.profile.name.split(" ")[0])+".",esc(active().tagline),btn("＋ Create an update","create-post"))+
   '<section class="role-hero '+esc(active().theme)+'"><div><span class="eyebrow">THE FOUNDER NATION · '+esc(state.activeRole.toUpperCase())+'</span><h2>'+esc(active().tagline)+'</h2><p>One ecosystem, designed around the work you need to get done.</p><div class="hero-actions">'+btn("Explore ecosystem","go-discover","btn btn-light")+btn("Edit profile","go-profile","btn btn-ghost-light")+'</div></div><div class="hero-orbit"><span>TFN</span><i></i><b></b></div></section>'+
   renderMotionRail()+
   '<div class="metric-grid">'+metrics.map(m=>metric(...m)).join("")+'</div>'+
   '<div class="dashboard-grid"><section class="dashboard-main"><div class="section-title"><div><h2>From your ecosystem</h2><p>Recent conversations from members you can discover.</p></div><button class="text-link" data-view="social">Open feed →</button></div>'+posts(5)+'</section><aside class="dashboard-side"><section class="panel action-panel"><span class="eyebrow">YOUR NEXT MOVES</span><h3>Keep building momentum.</h3><button class="check-action" data-view="discover"><span class="check-circle">1</span><span>Discover people</span><b>↗</b></button><button class="check-action" data-view="connect"><span class="check-circle">2</span><span>Grow your network</span><b>↗</b></button><button class="check-action" data-view="opportunities"><span class="check-circle">3</span><span>Explore opportunities</span><b>↗</b></button></section></aside></div>';
 }

 const metrics=state.activeRole==="Founder"?[["Profile views","248","+18% this month"],["Investor interest","12","3 new this week"],["Network","86","meaningful connections"]]:state.activeRole==="Investor / VC"?[["Founder profiles","128","discovered this month"],["Saved opportunities","18","in your watchlist"],["Meetings","06","upcoming"]]:state.activeRole==="Incubator"?[["Active teams","24","across 2 cohorts"],["Applications","38","awaiting review"],["Mentors","16","in your network"]]:state.activeRole==="E-Cell"?[["Startup teams","18","on your campus"],["Events","04","planned this term"],["Members","620","campus community"]]:state.activeRole==="Organization"?[["Team members","42","across 3 departments"],["Opportunities","08","published"],["Events","03","upcoming"]]:state.activeRole==="TFN Admin"?[["Members","12.4k","illustrative total"],["Pending reviews","24","need attention"],["Reports","07","in moderation queue"]]:[["Following","24","people & teams"],["Communities","03","spaces joined"],["Events","02","upcoming"]];
 return `${heading(active().short.toUpperCase()+" · YOUR WORKSPACE","Good to see you, "+esc(state.profile.name.split(" ")[0])+".",esc(active().tagline),btn("＋ Create an update","create-post"))}<section class="role-hero ${active().theme}"><div><span class="eyebrow">THE FOUNDER NATION · ${esc(state.activeRole.toUpperCase())}</span><h2>${esc(active().tagline)}</h2><p>One ecosystem, designed around the work you need to get done.</p><div class="hero-actions">${btn("Explore ecosystem","go-discover","btn btn-light")}${btn("Edit profile","go-profile","btn btn-ghost-light")}</div></div><div class="hero-orbit"><span>TFN</span><i></i><b></b></div></section>${renderMotionRail()}<div class="metric-grid">${metrics.map(m=>metric(...m)).join("")}</div><div class="dashboard-grid"><div class="dashboard-main">${renderRoleDashboardExtra()}${section("From your ecosystem","Conversations and updates worth your attention",`<button class="text-link" data-view="social">Open social feed →</button>`)}${posts()}</div><aside class="dashboard-side"><section class="panel action-panel"><span class="eyebrow">YOUR NEXT MOVES</span><h3>Make progress this week.</h3>${active().nav.filter(x=>["discover","connect","events","opportunities","tools","applications","teams","services","approvals"].includes(x[0])).slice(0,3).map((x,i)=>`<button class="check-action" data-view="${x[0]}"><span class="check-circle">${i+1}</span><span>${esc(x[1])}</span><b>↗</b></button>`).join("")}</section><section class="panel nudge-panel"><span class="eyebrow">TFN NOTE</span><h3>Relationships compound.</h3><p>One thoughtful introduction can change the direction of a journey. Make it count.</p><button class="text-link" data-view="connect">Find your people →</button></section></aside></div>`;
}

function renderSocial(){
 const feedTab=state.feedTab||"for-you";
 return heading("THE SOCIAL LAYER","The ecosystem, in conversation.","Share progress, ask for help, exchange perspectives and celebrate the work.",btn("＋ Create a post","create-post"))+
 renderMotionRail()+
 '<div class="feed-layout"><section class="feed-main"><div class="feed-intro"><span class="eyebrow">YOUR NETWORK, IN MOTION</span><p>Updates from the people building across TFN.</p></div><div class="feed-tabs">'+
 '<button class="'+(feedTab==="for-you"?"active":"")+'" data-action="feed-tab" data-tab="for-you">For you</button>'+
 '<button class="'+(feedTab==="following"?"active":"")+'" data-action="feed-tab" data-tab="following">Following</button>'+
 '<button class="'+(feedTab==="latest"?"active":"")+'" data-action="feed-tab" data-tab="latest">Latest</button></div>'+
 '<form id="post-form" class="composer panel"><div class="composer-input">'+avatar(state.profile.name)+'<input name="post" placeholder="Share an idea, ask for help, or celebrate a milestone…" maxlength="600" required></div><div class="composer-footer"><button type="button" class="subtle-action" data-action="ask-question">+ Ask a question</button><button class="btn btn-dark btn-small">Post →</button></div></form>'+posts(30)+'</section>'+
 '<aside class="feed-side"><section class="panel side-prompt"><span class="eyebrow">A SMALL NUDGE</span><h3>Make one meaningful connection today.</h3><p>Start with someone whose work makes you curious.</p><button class="text-link" data-view="connect">Find your people →</button></section><section class="panel trending">'+section("Topics to explore")+
 ["#BuildingInPublic","#Fundraising","#AIforBusiness","#FounderWellbeing"].map(x=>'<button class="trend-row" data-action="search-topic" data-topic="'+x+'"><b>'+x+'</b><small>Explore the conversation</small></button>').join("")+
 '</section></aside></div>';
}
function renderDiscover(){const q=state.search.toLowerCase();const list=people.filter(p=>(p.name+" "+p.role+" "+p.bio+" "+p.tags.join(" ")).toLowerCase().includes(q)).filter(p=>state.filters.discover==="All"||p.kind===state.filters.discover);return `${heading("EXPLORE THE ECOSYSTEM","Find people worth knowing.","Discover founders, investors, builders, organizations and ideas across TFN.",chip(list.length+" profiles"))}<div class="filter-toolbar"><div class="filter-pills">${["All","Founder","Investor","Incubator","E-Cell","Professional"].map(f=>`<button class="${state.filters.discover===f?"active":""}" data-action="discover-filter" data-filter="${f}">${f}</button>`).join("")}</div><span class="muted-copy">Only profiles visible to your role and privacy settings appear here.</span></div><div class="people-grid">${list.map(p=>`<article class="person-card panel"><div class="person-cover ${p.kind.toLowerCase()}"></div><div class="person-body">${avatar(p.name,"avatar-large")}<div class="person-type">${chip(p.kind)} ${chip("Verified","green")}</div><h3>${esc(p.name)}</h3><p class="person-role">${esc(p.role)}</p><p class="person-bio">${esc(p.bio)}</p><div class="tag-row">${p.tags.map(chip).join("")}</div><div class="person-meta"><span>⌖ ${esc(p.place)}</span><span>${p.mutual} mutual connections</span></div><div class="person-actions">${btn(state.connections.includes(p.id)?"✓ Connected":"+ Connect","connect",state.connections.includes(p.id)?"btn btn-outline full":"btn btn-primary full",`data-id="${p.id}"`)}<button class="icon-outline" data-action="view-person" data-id="${p.id}">↗</button></div></div></article>`).join("")||'<div class="empty-state panel">No matching profiles. Try a broader search.</div>'}</div>`;}
function renderConnect(){const connected=people.filter(p=>state.connections.includes(p.id));return `${heading("TFN CONNECT","Relationships, not just contacts.","Warm introductions, shared context and a network you can grow with.",btn("Find people ↗","go-discover"))}<section class="connect-hero panel"><div><span class="eyebrow">THE HUMAN NETWORK</span><h2>Every great journey<br>has a few great people.</h2><p>Build professional relationships with intent. Remember how you met and where you can help.</p></div><div class="connect-number"><b>${connected.length}</b><span>connections</span></div></section>${connected.length?`<div class="people-grid">${connected.map(p=>`<article class="person-card panel"><div class="person-cover ${p.kind.toLowerCase()}"></div><div class="person-body">${avatar(p.name,"avatar-large")}<h3>${esc(p.name)}</h3><p>${esc(p.role)}</p><p class="person-bio">${esc(p.bio)}</p><button class="btn btn-outline full" data-action="message-person" data-id="${p.id}">Message</button></div></article>`).join("")}</div>`:`<div class="empty-state panel"><span class="empty-icon">↗</span><h3>Your network starts with one conversation.</h3><p>Discover people who share your interests, then send a connection request with a thoughtful note.</p>${btn("Discover people","go-discover")}</div>`}<div class="privacy-callout panel"><b>Networking with context</b><p>QR scans at events can help you remember where you met someone. Being in the same room never automatically creates a connection or reveals attendance.</p></div>`;}
function renderMatch(){
 const dating=state.matchMode==="romantic";
 const liveMatches=new Set(state.datingMatches||[]);
 const source=dating
  ?(state.liveMode?(state.datingCandidates||[]):matches.filter(person=>person.modes.includes("romantic")))
  :(state.liveMode?people:matches.filter(person=>person.modes.includes("professional")));
 const skipped=new Set(state.matchPasses||[]);
 const list=source.filter(person=>!skipped.has(person.id));
 const heroTitle=dating?"A good connection starts with curiosity.":"Find your next collaborator, co-founder or mentor.";
 const intro=dating
  ?"Only members who have explicitly enabled Dating appear here. Your professional profile stays separate."
  :"Discover people in the TFN network. Follow or connect with clear professional intent.";
 let content="";
 if(dating&&!state.datingEnabled){
  content='<div class="empty-state panel"><span class="empty-icon">♡</span><h3>Dating is opt-in, always.</h3><p>Create a separate Dating profile, choose what to share, and decide whether it is discoverable. Nothing is enabled by default.</p><button class="btn btn-primary" data-action="edit-dating-profile">Create Dating profile</button></div>';
 }else if(dating&&state.liveMode&&!list.length){
  content='<div class="empty-state panel"><span class="empty-icon">♡</span><h3>No opted-in profiles yet.</h3><p>There are no discoverable Dating profiles to show right now. Your profile stays hidden unless you choose to enable it.</p><button class="btn btn-outline" data-action="edit-dating-profile">Edit Dating profile</button></div>';
 }else if(dating){
  content='<div class="match-grid">'+list.map(person=>{
   const matched=liveMatches.has(person.id);
   return '<article class="match-card panel"><div class="match-art"><div class="match-avatar">'+esc(person.initials||ini(person.name))+'</div><span>'+esc(person.location||"")+'</span></div><div class="match-body"><h3>'+esc(person.name)+'</h3><p>'+esc(person.role||"TFN member")+'</p><p>'+esc(person.bio||"")+'</p><div class="tag-row">'+(person.tags||[]).map(chip).join("")+'</div><div class="match-actions">'+
    (matched?'<button class="btn btn-outline" data-action="message-match" data-id="'+esc(person.id)+'">Message match</button>':'<button class="btn btn-outline" data-action="match-pass" data-id="'+esc(person.id)+'">Not now</button><button class="btn btn-primary" data-action="match-interest" data-id="'+esc(person.id)+'">♡ Interested</button>')+
   '</div></div></article>';
  }).join("")+'</div>';
 }else if(state.liveMode){
  content='<div class="people-grid">'+(list.map(renderPersonCard).join("")||'<div class="empty-state panel"><h3>No profiles available yet</h3><p>As more members join TFN, relevant collaborators will appear here.</p></div>')+'</div>';
 }else{
  content='<div class="match-grid">'+list.map(person=>'<article class="match-card panel"><div class="match-art"><div class="match-avatar">'+esc(person.initials)+'</div><span>'+esc(person.location)+'</span></div><div class="match-body"><h3>'+esc(person.name)+'</h3><p>'+esc(person.role)+'</p><p>'+esc(person.bio)+'</p><div class="tag-row">'+person.tags.map(chip).join("")+'</div><div class="match-actions"><button class="btn btn-outline" data-action="match-pass" data-id="'+esc(person.id)+'">Not now</button><button class="btn btn-primary" data-action="match-interest" data-id="'+esc(person.id)+'">♡ Interested</button></div></div></article>').join("")+'</div>';
 }
 return heading("TFN MATCH","Meet people with intention.",intro)+
  '<section class="match-hero panel '+(dating?"dating":"")+'"><div><span class="eyebrow">MEET WITH INTENTION</span><h2>'+heroTitle+'</h2><p>'+intro+'</p></div><div class="match-symbol">'+(dating?"♡":"↗")+'</div></section>'+
  '<div class="mode-switch"><button class="'+(!dating?"active":"")+'" data-action="match-mode" data-mode="professional">Professional</button><button class="'+(dating?"active":"")+'" data-action="match-mode" data-mode="romantic">Dating</button></div>'+
  content+
  '<div class="privacy-callout panel"><b>Separate contexts. Mutual consent.</b><p>Dating discovery is opt-in. Interest is private until mutual. A match does not create a professional connection, and Dating messages stay in the Dating inbox.</p></div>';
}

function renderLaunchpad(){
 const listings=allStartups();
 const cards=listings.map(item=>{
  const status=item.status==='pending_review'?'Pending review':(item.status||'Published');
  return '<article class="startup-card panel"><div class="startup-top"><span class="startup-mark '+esc(item.tone||'apricot')+'">'+esc(item.mark||ini(item.name))+'</span>'+statusChip(status)+'</div><span class="eyebrow">'+esc(item.category||item.listingType||'Startup')+'</span><h3>'+esc(item.name)+'</h3><p>'+esc(item.description)+'</p><div class="tag-row">'+(item.tags||[]).map(chip).join('')+'</div><div class="startup-bottom"><span>'+esc(item.stage||'Stage not specified')+' · '+esc(item.location||'Location not specified')+'</span><button class="text-link" data-action="startup-detail" data-id="'+esc(item.id)+'">View listing →</button></div></article>';
 }).join('');
 return heading('TFN LAUNCHPAD','Ideas deserve a place to be discovered.','Explore startups and products built by founders across the ecosystem.',btn('+ Submit startup','submit-startup'))+
  '<section class="launch-hero panel"><div><span class="eyebrow">BUILT BY THE ECOSYSTEM</span><h2>From first idea<br>to real-world impact.</h2><p>A living showcase of startups, products and ambitious teams.</p></div><div class="launch-seal">BUILD<br><strong>01</strong></div></section>'+
  (state.liveMode?'<p class="small-note">Published listings are visible to TFN members. Your own submissions remain visible as pending review until approved.</p>':'')+
  '<div class="startup-grid">'+(cards||'<div class="empty-state panel"><h3>No startup listings yet.</h3><p>Be among the first to add a startup or product to Launchpad.</p></div>')+'</div>';
}
function renderCommunities(){return `${heading("TFN COMMUNITIES","Find your people.","Focused spaces for candid conversations, shared learning and peer support.",btn("+ Propose a community","create-community"))}<section class="community-hero panel"><span class="eyebrow">GROW TOGETHER</span><h2>Progress is a team sport.</h2><p>Join spaces built around the journeys and questions that bring us together.</p><label class="community-search">⌕ <input id="community-search" placeholder="Search communities…"></label></section><div class="community-grid">${communities.map(c=>`<article class="community-card panel"><div class="community-art ${c.tone}"><span>${c.art}</span></div><div class="community-body">${chip(c.topic)}<h3>${esc(c.name)}</h3><small>${c.members} members</small><p>${esc(c.desc)}</p><div class="community-footer"><button class="btn ${state.joined.includes(c.id)?"btn-outline":"btn-primary"} full" data-action="join-community" data-id="${c.id}">${state.joined.includes(c.id)?"✓ Joined":"Join community →"}</button></div></div></article>`).join("")}</div>`;}
function renderEvents(){const list=events.filter(e=>state.filters.event==="All"||e.type===state.filters.event);return `${heading("TFN EVENTS","Meet beyond the screen.","Discover founder meetups, investor sessions, workshops and ecosystem gatherings.",btn("+ Host an event","host-event"))}<section class="events-hero panel"><div><span class="eyebrow">SHOW UP. CONNECT. BUILD.</span><h2>Make room for<br>the right conversations.</h2><p>Find your next room, mentor or collaborator.</p></div><div class="events-date">2027<br><strong>TOGETHER</strong></div></section><div class="filter-toolbar"><div class="filter-pills">${["All","Online","In person","Hybrid"].map(f=>`<button class="${state.filters.event===f?"active":""}" data-action="event-filter" data-filter="${f}">${f}</button>`).join("")}</div>${chip("Calendar integrated")}</div><div class="event-list">${list.map(e=>`<article class="event-row panel"><div class="event-date"><b>${e.day}</b><span>${e.month}</span></div><div class="event-info"><span class="eyebrow">${esc(e.tag)}</span><h3>${esc(e.title)}</h3><p>${esc(e.type)} · ${esc(e.location)} · ${esc(e.time)}</p><small>Hosted by ${esc(e.host)} · ${e.attendees} / ${e.capacity} attending</small></div><div class="event-actions">${chip(state.rsvps.includes(e.id)?"Registered":e.price,"green")}<button class="btn ${state.rsvps.includes(e.id)?"btn-outline":"btn-primary"}" data-action="event-rsvp" data-id="${e.id}">${state.rsvps.includes(e.id)?"✓ Going":"Reserve spot"}</button><button class="text-link" data-action="event-detail" data-id="${e.id}">Details →</button></div></article>`).join("")}</div><div class="privacy-callout panel"><b>Attendance is yours to control.</b><p>Hosts see the registration data needed to run an event. Attendee visibility is controlled by each member. Check-in does not automatically create connections or expose hidden attendance.</p></div>`;}
function renderOpportunities(){return `${heading("TFN OPPORTUNITIES","The next move could be here.","Find jobs, capital, programs and collaborations across the ecosystem.",btn("+ Post opportunity","post-opportunity"))}<div class="opportunity-intro"><h2>Opportunity meets preparation.</h2><p>Relevant paths for founders, talent, investors and ecosystem builders.</p></div><div class="filter-toolbar"><div class="filter-pills">${["All","Hiring","Funding","Program","Collaboration"].map(f=>`<button class="${state.filters.opportunity===f?"active":""}" data-action="opportunity-filter" data-filter="${f}">${f}</button>`).join("")}</div><span class="muted-copy">Curated opportunities · Role-aware visibility</span></div><div class="opportunity-list">${opportunities.filter(o=>state.filters.opportunity==="All"||o.kind===state.filters.opportunity).map(o=>`<article class="opportunity-row panel"><div class="opp-icon">${o.kind==="Funding"?"₹":o.kind==="Hiring"?"↗":o.kind==="Program"?"✦":"◎"}</div><div class="opp-body"><div class="eyebrow">${esc(o.kind)} · ${esc(o.posted)}</div><h3>${esc(o.title)}</h3><b>${esc(o.org)}</b><p>${esc(o.desc)}</p><div class="tag-row">${o.tags.map(chip).join("")}${chip("⌖ "+o.location)}</div></div><div class="opp-actions"><button class="bookmark" data-action="save" data-id="${o.id}">♧</button><button class="btn btn-primary" data-action="apply" data-id="${o.id}">${state.applied.includes(o.id)?"Applied ✓":"View & apply →"}</button></div></article>`).join("")}</div>`;}
function renderMessages(){
 const list=state.conversations.filter(conversation=>(state.inboxTab==="all"||conversation.context===state.inboxTab)&&(conversation.context!=="dating"||state.datingEnabled)&&!(state.blockedMembers||[]).includes(conversation.name)&&!(state.blockedMemberIds||[]).includes(conversation.peerId));
 const chat=list.find(conversation=>conversation.id===state.activeChat)||list[0];
 const mode=state.liveMode?"Live":"Preview";
 return heading("YOUR INBOX","Keep good conversations moving.","One inbox, clear contexts and control over who can reach you.",btn("+ New message","new-message"))+
  '<div class="messages-layout panel"><aside class="chat-list"><div class="chat-list-head"><h2>Inbox</h2>'+chip(list.length+" chats")+'</div><div class="inbox-tabs">'+[["all","All"],["professional","Professional"],["social","Social"],["dating","Dating"]].map(([key,label])=>'<button class="'+(state.inboxTab===key?"active":"")+'" data-action="inbox-tab" data-tab="'+key+'">'+label+'</button>').join("")+'</div>'+
  list.map(conversation=>'<button class="chat-preview '+(chat&&chat.id===conversation.id?"active":"")+'" data-action="open-chat" data-id="'+esc(conversation.id)+'">'+avatar(conversation.name,"avatar-small")+'<span><b>'+esc(conversation.name)+'</b><small>'+esc(conversation.preview)+'</small></span><time>'+esc(conversation.time)+'</time></button>').join("")+
  '</aside><section class="chat-window">'+(chat?'<div class="chat-head">'+avatar(chat.name,"avatar-small")+'<div><b>'+esc(chat.name)+'</b><small>'+esc(chat.context)+' conversation · '+mode+'</small></div><button class="more-icon" data-action="chat-safety" data-id="'+esc(chat.id)+'" aria-label="Conversation safety options">•••</button></div><div class="context-banner">◎ This conversation is in your <b>'+esc(chat.context)+'</b> inbox. Context changes require both people to agree.</div><div class="chat-messages">'+(chat.messages||[]).map(message=>'<div class="message-bubble '+(message.from==="me"?"mine":"")+'">'+esc(message.text)+'</div>').join("")+'</div><form class="message-compose" data-form="message" data-id="'+esc(chat.id)+'"><input name="message" placeholder="Write a message…" maxlength="1000" required><button class="send-button">↑</button></form>':'<div class="empty-state"><span class="empty-icon">✉</span><h3>No conversation in this inbox.</h3><p>Start with an accepted connection, or open a conversation from a mutual Dating match.</p>'+btn("Discover people","go-discover")+'</div>')+'</section></div>'+
  '<p class="small-note">'+(state.liveMode?"Messages are stored in TFN Main and shown only to conversation participants. You can report a message or block a member from conversation options.":"Preview conversations are stored in this browser only.")+'</p>';
}

function renderTools(){return `${heading("FOUNDER TOOLKIT","Small tools. Better decisions.","Practical utilities for the everyday work of building a company.")}<div class="tool-grid"><section class="panel tool-card"><span class="eyebrow">FINANCE</span><h3>Runway calculator</h3><p>Estimate how many months your current cash can support operations.</p><form id="runway-form"><label>Available cash (₹)<input name="cash" type="number" value="${state.tools.cash}" min="0"></label><label>Monthly net burn (₹)<input name="burn" type="number" value="${state.tools.burn}" min="0"></label><label>Team size<input name="team" type="number" value="${state.tools.team}" min="0"></label><button class="btn btn-primary">Calculate runway</button></form><div class="tool-result"><strong>${months()}</strong><span>estimated runway</span></div></section><section class="panel tool-card"><span class="eyebrow">FUNDRAISING</span><h3>Ownership dilution</h3><p>Estimate post-money ownership after a new investment.</p><form id="dilution-form"><label>Pre-money valuation (₹)<input name="pre" type="number" value="100000000" min="1"></label><label>Investment amount (₹)<input name="investment" type="number" value="20000000" min="0"></label><button class="btn btn-primary">Calculate dilution</button></form><div class="tool-result" id="dilution-result"><strong>16.7%</strong><span>indicative investor ownership</span></div></section><section class="panel tool-card"><span class="eyebrow">GO-TO-MARKET</span><h3>ICP clarity canvas</h3><p>Structure the customer profile before spending on acquisition.</p>${btn("Open ICP canvas →","icp","btn btn-outline")}</section><section class="panel tool-card"><span class="eyebrow">OPERATIONS</span><h3>Founder weekly review</h3><p>Track priorities, blockers, decisions and the one outcome that matters.</p>${btn("Start weekly review →","weekly-review","btn btn-outline")}</section></div><div class="privacy-callout panel"><b>Decision support, not financial advice.</b><p>Indicative calculators only. Validate assumptions with qualified professionals for legal, tax, accounting and investment decisions.</p></div>`;}
function renderProfile(){return `${heading("YOUR IDENTITY","Your story, your work, your network.","One person identity. Multiple verified roles and organization affiliations.",btn("Edit profile","edit-profile","btn btn-outline"))}<section class="profile-cover panel"><div class="profile-cover-art"></div><div class="profile-main">${avatar(state.profile.name,"avatar-xl")}<div>${chip(state.activeRole,"green")}<h2>${esc(state.profile.name)}</h2><p>${esc(state.profile.headline)}</p><small>⌖ ${esc(state.profile.location)}</small></div><button class="btn btn-outline" data-action="edit-profile">Edit profile</button></div></section><div class="profile-layout"><div><section class="panel profile-section"><h3>About</h3><p>${esc(state.profile.about)}</p></section><section class="panel profile-section"><h3>Experience & education</h3><div class="timeline"><b>${esc(state.profile.headline)}</b><small>${esc(state.profile.company)} · Current</small></div><button class="text-link" data-action="edit-profile">+ Add experience</button></section><section class="panel profile-section"><h3>Roles & affiliations</h3>${chip(state.activeRole,"green")} ${chip("Personal identity")}<p>Additional roles and organizational affiliations require review. Switching workspaces does not change your underlying identity.</p></section></div><aside class="panel profile-section"><h3>Profile strength</h3><div class="score"><b>${profileStrength()}%</b><span>Profile strength</span></div><div class="progress"><i style="width:${profileStrength()}%"></i></div><p>Add achievements and interests to make introductions more relevant.</p><h3>Your TFN ID</h3><div class="tfn-id">TFN · ${ini(state.profile.name)} · 000284</div></aside></div>`;}
function renderStartup(){return `${heading("YOUR COMPANY","The startup behind your journey.","Manage startup identity, story, team and visibility.",btn("Edit startup","edit-startup","btn btn-outline"))}<section class="startup-profile-hero panel"><span class="startup-mark apricot">O</span><div>${chip("Verified","green")}<h2>${esc(state.profile.company)}</h2><p>Fintech · B2B SaaS · Seed · Bengaluru</p></div><button class="btn btn-outline" data-action="edit-startup">Edit profile</button></section><div class="metric-grid">${metric("Profile views","248","+18% this month")}${metric("Followers","1,284","+6% this month")}${metric("Investor interest","12","3 new this week")}</div><div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">YOUR STORY</span><h3>Make the problem clear.</h3><p>Explain who you serve, the problem you solve and the proof behind it.</p><button class="text-link" data-action="edit-startup">Update startup story →</button></section><section class="panel widget-card"><span class="eyebrow">YOUR TEAM</span><h3>Bring your builders together.</h3><p>Add co-founders and teammates with clear organization roles and permissions.</p><button class="text-link" data-action="team-manage">Manage team →</button></section></div>`;}
const modules={
 dealflow:["INVESTOR WORKSPACE","Dealflow","Review founders and opportunities that fit your investment interests.",[["◈","New founder profiles","12 profiles match saved interests","New"],["↗","Warm introduction requests","4 introductions requested this week","Pending"],["✳","Funding opportunities","8 current funding calls","Open"]]],
 portfolio:["INVESTOR WORKSPACE","Portfolio","Keep company updates, relationships and follow-ups organized.",[["O","OrbitPay","Fintech · Seed · Last update 3 days ago","On track"],["T","TerraLoop","ClimateTech · Pre-seed · Last update 1 week ago","Update due"]]],
 applications:["INCUBATOR WORKSPACE","Applications","Review startup applications and coordinate decisions.",[["01","Application review","38 applications received","Pending"],["02","Shortlist","9 teams shortlisted for interview","In review"],["03","Decision panel","4 decisions waiting for panel notes","Scheduled"]]],
 programs:["INCUBATOR WORKSPACE","Programs & cohorts","Manage cohort timelines, mentors, milestones and demo days.",[["W","Winter Cohort","24 teams · Week 3 of 6","Active"],["S","Summer Fellowship","Applications open","Open"],["M","Mentor calendar","16 mentors available","Ready"]]],
 mentors:["INCUBATOR WORKSPACE","Mentor network","Connect portfolio companies with experts and experienced operators.",[["01","Product mentors","6 mentors across product and design","Available"],["02","Finance mentors","4 mentors across finance and legal","Available"]]],
 teams:["E-CELL WORKSPACE","Startup teams","Track student-led teams, idea stage and support requirements.",[["01","Campus teams","18 registered teams","Active"],["02","Mentor requests","6 teams asking for support","Pending"]]],
 competitions:["E-CELL WORKSPACE","Challenges & competitions","Run challenges, applications, judging and shortlists.",[["59","EVOLVEX Founder Challenge","59-second founder pitch format","Draft"],["01","Campus idea challenge","Applications and judging rubric","Open"]]],
 partners:["E-CELL WORKSPACE","Industry partners","Coordinate industry, alumni and ecosystem partnerships.",[["01","Industry network","12 partner organizations","Active"],["02","Alumni mentors","28 alumni listed","Active"]]],
 organization:["ORGANIZATION WORKSPACE","Organization profile","Manage your verified organization identity and public presence.",[["◇","Public identity","Description, website, focus areas and location","78% complete"],["♧","Team and roles","42 members across 3 departments","Active"],["✓","Verification","Documents and authorized representative","In review"]]],
 people:["ORGANIZATION WORKSPACE","People & members","Invite teammates and control access to organization features.",[["♧","Members","42 active members","Active"],["+","Invitations","12 invitations awaiting response","Pending"]]],
 partnerships:["ORGANIZATION WORKSPACE","Partnerships","Build and manage collaboration with the wider ecosystem.",[["↗","Partnership enquiries","5 organizations interested","New"],["◇","Current partners","12 active relationships","Active"]]],
 services:["PROFESSIONAL WORKSPACE","My services","Showcase what you do, who you help and how people can work with you.",[["01","Service profile","Positioning, scope and pricing","Draft"],["02","Portfolio","Case studies and proof of work","Add examples"]]],
 leads:["PROFESSIONAL WORKSPACE","Enquiries & leads","Manage inbound interest and collaboration requests.",[["01","New enquiries","2 requests need your reply","New"],["02","Active projects","4 conversations in progress","Active"]]],
 approvals:["TFN ADMIN","Role approvals","Review eligibility and verify role applications.",[["Founder","Founder role application · OrbitPay","Pending"],["Investor","Investor organization · Northstar Ventures","Pending"],["E-Cell","University E-Cell affiliation","Pending"]]],
 moderation:["TFN ADMIN","Moderation queue","Review community reports, member safety and platform policy issues.",[["⚑","Reported post","Harassment / conduct report","Priority"],["⚑","Profile review","Possible impersonation","Pending"]]],
 organizations:["TFN ADMIN","Organizations","Verify institutional accounts and manage organization status.",[["◇","Northstar Ventures","Investor organization","Verified"],["◇","AIC Launchpad","Incubator organization","Verified"],["◇","University Innovation Network","E-Cell network","Pending"]]],
 analytics:["TFN ADMIN","Platform insights","Review ecosystem health and activity signals.",[["12.4k","Member accounts","Illustrative member base","Trend"],["3.5k","Community participants","Across public ecosystem communities","Trend"],["186","Verified organizations","Institutional ecosystem","Trend"]]]
};
function renderModule(){const d=modules[view];if(!d)return renderHome();return `${heading(d[0],d[1],d[2],btn("+ Create new","module-create"))}<section class="workspace-summary panel"><span class="eyebrow">${esc(state.activeRole.toUpperCase())} WORKSPACE</span><h2>${esc(d[1])}</h2><p>${esc(d[2])}</p><div class="hero-actions">${btn("Manage permissions","go-settings","btn btn-outline")}${btn("View activity","toast","btn btn-ghost","data-message='Activity view is a preview.'")}</div></section><div class="workspace-list">${d[3].map(x=>`<article class="workspace-row panel"><span class="workspace-row-icon">${x[0]}</span><div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div>${chip(x[3],"amber")}<button class="text-link" data-action="module-item" data-title="${esc(x[1])}">Open →</button></article>`).join("")}</div>`;}
function renderLive(){return `${heading("TFN LIVE","Bring the ecosystem into the room.","Founder conversations, community sessions and live learning.")}<section class="live-hero panel"><span>◉</span><div class="eyebrow">LIVE AT TFN</div><h2>Good ideas deserve<br>a bigger room.</h2><p>Join curated sessions or watch conversations from the ecosystem.</p>${btn("Explore upcoming events","go-events","btn btn-light")}</section><div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">TFN TALKS</span><h3>From zero to your first 100 customers</h3><p>Replay · 32 min · Founder conversation</p></section><section class="panel widget-card"><span class="eyebrow">CAPITAL NOTES</span><h3>What investors look for before a pitch</h3><p>Upcoming · Jan 08 · Investor discussion</p></section></div>`;}
function renderAsk(){return `${heading("ASK TFN","Your ecosystem copilot.","Get help navigating people, programs, events and the work of building.")}<section class="ask-hero panel"><span>✧</span><div class="eyebrow">ASK THE FOUNDER NATION</div><h2>What are you working through?</h2><p>Ask about fundraising preparation, founder tools, network discovery or your next step.</p></section><div class="prompt-chips">${["Prepare for my first investor meeting","Improve my startup profile","Find relevant communities","Plan a campus startup event"].map(p=>`<button data-action="ask-prompt" data-prompt="${p}">${p} ↗</button>`).join("")}</div><section class="ask-chat panel"><div class="ask-output" id="ask-output"><div class="ask-message"><span>✧</span><div><b>Welcome to Ask TFN.</b><p>I can help you structure the next step and find the right part of the ecosystem. This preview uses guided demo responses, not a connected AI model or private member search.</p></div></div></div><form id="ask-form" class="ask-compose"><input name="question" placeholder="Ask TFN anything…" required maxlength="500"><button class="btn btn-primary">Ask ↗</button></form></section>`;}
function renderLearning(){return `${heading("TFN LEARNING","Learn from people who have built it.","A future learning layer for founder skills, playbooks and ecosystem expertise.",chip("Planned launch","amber"))}<section class="learning-hero panel"><span class="eyebrow">LEARN · BUILD · REPEAT</span><h2>Practical knowledge<br>for ambitious builders.</h2><p>Curated learning paths, founder-led sessions and hands-on resources.</p></section><div class="learning-grid">${[["Founder fundamentals","From idea validation to first customers","6 lessons"],["Fundraising readiness","Build your story, data room and investor process","8 lessons"],["Go-to-market","Positioning, distribution and repeatable growth","7 lessons"]].map((x,i)=>`<article class="panel learning-card"><div class="learning-number">0${i+1}</div><span class="eyebrow">LEARNING PATH</span><h3>${x[0]}</h3><p>${x[1]}</p><small>${x[2]} · Coming soon</small></article>`).join("")}</div>`;}
function renderSettingsTab(tab){if(tab==="Workspaces & roles")return `<h2>Workspaces & roles</h2><p>One identity can hold multiple approved roles and organization affiliations.</p><div class="setting-row"><div><b>Active workspace</b><small>${esc(state.activeRole)}</small></div>${btn("Switch workspace","role-switch","btn btn-outline")}</div><div class="setting-row"><div><b>Request another role</b><small>Restricted roles require evidence and TFN review.</small></div>${btn("Request role","request-role","btn btn-outline")}</div>`;if(tab==="Privacy")return `<h2>Privacy controls</h2><p>Choose what people can discover and what stays private.</p><div class="setting-row"><div><b>Profile visibility</b><small>Control who can see your profile.</small></div><select id="profile-visibility"><option value="public" ${state.privacy.profile==="public"?"selected":""}>Public</option><option value="members" ${state.privacy.profile==="members"?"selected":""}>TFN members</option><option value="connections" ${state.privacy.profile==="connections"?"selected":""}>Connections only</option></select></div>${state.liveMode?'<p class="small-note">Event attendance and incoming-request preferences are not yet configurable in live accounts.</p>':toggle("attendance","Show my event attendance","Let members see events you choose to attend.")+toggle("requests","Allow connection requests","Control who can send you a connection request.")}`;if(tab==="Dating mode")return `<h2>Dating mode</h2><p>Romantic discovery is separate, optional and never inferred from professional activity.</p>${toggle("dating","Enable Dating","Create a separate dating profile and appear only to opted-in members.","dating")}<div class="setting-row"><div><b>Separate profile</b><small>${esc(state.datingProfile?.display_name||state.profile.name)} · ${state.datingProfile?.discoverable?"Discoverable":"Not discoverable"}</small></div>${btn("Edit Dating profile","edit-dating-profile","btn btn-outline")}</div><div class="privacy-callout"><b>Mutual consent is required.</b><p>Dating conversations do not appear in professional inbox views. Context changes require both participants to agree.</p></div>`;if(tab==="Notifications")return `<h2>Notifications</h2><p>Choose what deserves your attention. In-app alerts can cover connections, messages, events, opportunities, community activity and Launchpad reviews. Choose the categories that should reach you.</p>${toggle("connections","Connection updates","Requests, accepts and introductions.","notify")}${toggle("events","Events and reminders","Registration, changes and upcoming events.","notify")}${toggle("opportunities","Opportunities","Relevant roles, funding and programs.","notify")}${toggle("community","Community activity","Replies and updates from joined communities.","notify")}${toggle("email","Email digest preference","Saved for a future email digest; delivery is not enabled yet.","notify")}`;if(tab==="Security")return `<h2>Security</h2><p>Security controls become available when account services are connected.</p><div class="setting-row"><div><b>Password & recovery</b><small>Manage login credentials and recovery methods.</small></div>${chip("Backend required","amber")}</div><div class="setting-row"><div><b>Multi-factor authentication</b><small>Use a second factor for sensitive accounts.</small></div>${chip("Planned","amber")}</div><div class="setting-row"><div><b>Active sessions</b><small>Review and revoke signed-in devices.</small></div>${chip("Backend required","amber")}</div>`;return `<h2>Account</h2><p>Manage your basic member information.</p><div class="setting-row"><div><b>Personal profile</b><small>${esc(state.profile.name)} · ${esc(state.profile.location)}</small></div>${btn("Edit","edit-profile","btn btn-outline")}</div>`;}
function toggle(k,title,desc,group="privacy"){const s=group==="dating"?{dating:state.datingEnabled}:state[group];return `<div class="setting-row"><div><b>${title}</b><small>${desc}</small></div><label class="switch"><input type="checkbox" data-setting="${k}" data-group="${group}" ${s[k]?"checked":""}><span></span></label></div>`;}
function renderSettings(){return `${heading("SETTINGS & PRIVACY","You decide how you show up.","Manage identity, workspaces, visibility and notification preferences.")}<div class="settings-layout"><aside class="settings-nav">${["Account","Workspaces & roles","Privacy","Dating mode","Notifications","Security"].map((t,i)=>`<button class="${i===0?"active":""}" data-action="settings-tab" data-tab="${t}">${t}</button>`).join("")}</aside><section class="settings-content panel" id="settings-content">${renderSettingsTab("Account")}</section></div>`;}
function renderAdmin(){return `${heading("TFN CONTROL ROOM","Trust is the product.","Review access, protect members and keep the ecosystem healthy.")}<div class="metric-grid">${metric("Role applications","24","awaiting review")}${metric("Content reports","07","moderation queue")}${metric("Verified organizations","186","across ecosystem")}${metric("Active members","12.4k","illustrative data")}</div><div class="admin-grid"><section class="panel admin-queue">${section("Needs your attention","Illustrative review queue",`<button class="text-link" data-view="approvals">All approvals →</button>`)}${[["Founder role request","Founder wants to add a verified startup role."],["Investor organization","Documents submitted for review."],["E-Cell affiliation","University email and faculty sponsor supplied."],["Reported post","Community member flagged a post."]].map((x,i)=>`<div class="review-row"><span>${i===3?"⚑":"✓"}</span><div><b>${x[0]}</b><small>${x[1]}</small></div>${chip("Pending","amber")}<button class="text-link" data-action="module-item" data-title="${x[0]}">Review →</button></div>`).join("")}</section><section class="panel widget-card"><span class="eyebrow">PLATFORM PRINCIPLE</span><h3>Least privilege by default.</h3><p>Role approval, organization membership and privileged actions are server-side decisions, never editable profile fields.</p><button class="text-link" data-view="settings">Review policies →</button></section></div>`;}
function renderPage(){if(view==="home")return renderHome();if(view==="social")return renderSocial();if(view==="discover")return renderDiscover();if(view==="connect")return renderConnect();if(view==="match")return renderMatch();if(view==="launchpad")return renderLaunchpad();if(view==="communities")return renderCommunities();if(view==="events")return renderEvents();if(view==="opportunities")return renderOpportunities();if(view==="messages")return renderMessages();if(view==="tools")return renderTools();if(view==="profile")return renderProfile();if(view==="startup")return renderStartup();if(view==="live")return renderLive();if(view==="ask")return renderAsk();if(view==="learning")return renderLearning();if(view==="settings")return renderSettings();if(view==="admin")return renderAdmin();return renderModule();}
function render(){document.title=`${active().short} · TFN — The Founder Nation`;document.querySelector("#app").innerHTML=renderShell(renderPage());}
function modal(title,body,submit="Save",id="modal-form"){document.querySelector("#modal-root").innerHTML=`<div class="modal-backdrop" data-action="close-modal"><section class="modal panel" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><h2 id="modal-title">${title}</h2><button class="icon-btn" data-action="close-modal" aria-label="Close">×</button></div><form id="${id}"><div class="modal-body">${body}</div><div class="modal-footer"><button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button><button class="btn btn-primary">${submit}</button></div></form></section></div>`;document.querySelector("#modal-root input,#modal-root textarea,#modal-root select")?.focus();}
function closeModal(){document.querySelector("#modal-root").innerHTML="";}
function openNotifications(){
 const items=state.notifications||[];
 const unread=items.filter(item=>!item.read_at).length;
 const body=items.length?items.map(item=>'<button type="button" class="notification-row '+(!item.read_at?"unread":"")+'" data-action="open-notification" data-id="'+esc(item.id)+'"><span class="notification-mark">•</span><span><b>'+esc(item.title)+'</b><small>'+esc(item.body||"")+'</small><time>'+esc(item.created_at?new Date(item.created_at).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"}):"Recently")+'</time></span></button>').join(""):'<div class="empty-state"><span class="empty-icon">♧</span><h3>You are all caught up.</h3><p>New connection, message and community activity will appear here.</p></div>';
 modal("Notifications",'<div class="notification-list">'+body+'</div><div class="notification-footer">'+(unread?'<button type="button" class="text-link" data-action="mark-all-notifications">Mark all as read</button>':'<span class="muted-copy">No unread notifications</span>')+'</div>',"Done","notifications-form");
}
function openReportModal(targetType,targetId,label){
 if(!targetId){toast("This item cannot be reported because its record is unavailable.");return;}
 modal("Report "+esc(label||"content"),'<p class="muted-copy">Reports are private and reviewed by TFN. Choose the closest reason and add context when useful.</p><label class="field-label">Reason<select name="reason" required><option value="">Choose a reason</option><option>Spam or misleading content</option><option>Harassment or bullying</option><option>Hate or abusive content</option><option>Scam or impersonation</option><option>Inappropriate content</option><option>Other</option></select></label><label class="field-label">Additional context (optional)<textarea name="details" rows="3" maxlength="3000"></textarea></label>',"Submit report","report-form");
 const form=document.getElementById("report-form");if(form){form.dataset.targetType=targetType;form.dataset.targetId=targetId;}
}

function switchRole(){const available=window.TFNBackend?.getAllowedRoles?.()||Object.keys(roles);modal("Switch your workspace",`<p class="muted-copy">One TFN identity can hold multiple approved roles. Switching workspaces never grants permission by itself.</p><label class="field-label">Choose workspace<select name="role">${available.map(r=>`<option ${r===state.activeRole?"selected":""}>${esc(r)}</option>`).join("")}</select></label><div class="privacy-callout"><b>Access is permission-controlled.</b><p>Restricted workspaces appear only after TFN approval.</p></div>` ,"Switch workspace","role-form");}
function editProfile(){modal("Edit your identity",`<label class="field-label">Full name<input name="name" value="${esc(state.profile.name)}" required maxlength="100"></label><label class="field-label">Professional headline<input name="headline" value="${esc(state.profile.headline)}" maxlength="160"></label><label class="field-label">Location<input name="location" value="${esc(state.profile.location)}" maxlength="100"></label><label class="field-label">About<textarea name="about" rows="4" maxlength="1000">${esc(state.profile.about)}</textarea></label><label class="field-label">Website<input name="website" type="url" value="${esc(state.profile.website)}"></label>`,"Save profile","profile-form");}
function createPost(){modal("Share with your ecosystem",`<label class="field-label">What would you like to share?<textarea name="post" rows="5" maxlength="600" required placeholder="Share progress, ask for help or start a useful conversation…"></textarea></label><label class="field-label">Post type<select name="kind"><option>Post</option><option>Question</option><option>Help request</option><option>Milestone</option><option>Open call</option></select></label><label class="field-label">Topics<input name="tags" placeholder="Founders, Fundraising, AI (comma separated)"></label>`,"Publish post","post-create-form");}
function rolesRequest(){return ["Founder","Investor / VC","Incubator",...((state.verifiedOrganizations||[]).length?["E-Cell"]:[]),"Organization","Professional / Service Provider"].filter(r=>r!==state.activeRole);}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){setView(nav.dataset.view);return;}
 const el=e.target.closest("[data-action]");if(!el)return;
 const a=el.dataset.action,id=el.dataset.id;
 if(a==="role-switch"){switchRole();return;}
 if(a==="go-discover"){setView("discover");return;}if(a==="go-profile"){setView("profile");return;}if(a==="go-settings"){setView("settings");return;}if(a==="go-events"){setView("events");return;}
 if(a==="notifications"){if(state.liveMode){openNotifications();return;}toast("You're up to date in this preview.");return;}
 if(a==="mark-all-notifications"){if(!state.liveMode)return;void (async()=>{try{await window.TFNBackend.markAllNotificationsRead();await window.TFNBackend.refreshWorkspace();openNotifications();}catch(error){toast(error?.message||"Could not update notifications.");}})();return;}
 if(a==="open-notification"){const item=(state.notifications||[]).find(x=>x.id===id);if(!item)return;void (async()=>{try{if(state.liveMode&&!item.read_at){await window.TFNBackend.markNotificationRead(id);await window.TFNBackend.refreshWorkspace();}closeModal();const route=String(item.target_path||"");setView(["home","social","discover","connect","communities","events","opportunities","messages","profile","match"].includes(route)?route:"home");}catch(error){toast(error?.message||"Could not open notification.");}})();return;}
 if(a==="edit-dating-profile"){const p=state.datingProfile||{};modal("Your separate Dating profile",'<p class="muted-copy">This profile is independent from your professional identity. You control whether it is discoverable.</p><label class="field-label">Display name<input name="displayName" required maxlength="100" value="'+esc(p.display_name||state.profile.name)+'"></label><label class="field-label">About you<textarea name="bio" rows="4" maxlength="1000">'+esc(p.bio||"")+'</textarea></label><label class="field-label">Location<input name="location" maxlength="100" value="'+esc(p.location||"")+'"></label><label class="field-label">Interests (comma separated)<input name="interests" maxlength="300" value="'+esc((p.interests||[]).join(", "))+'"></label><label class="setting-row"><span><b>Show me in Dating</b><small>Only opted-in members can discover this profile.</small></span><input type="checkbox" name="discoverable" '+(state.datingEnabled?"checked":"")+'></label>',"Save Dating profile","dating-profile-form");return;}
 if(a==="review-report"){const report=(state.moderationReports||[]).find(x=>x.id===id);if(!report)return;const statusValue=el.dataset.status;if(!["reviewing","actioned","dismissed"].includes(statusValue))return;void performLiveAction(()=>window.TFNBackend.reviewReport(id,statusValue),"Report updated.",{refresh:true});return;}
 if(a==="review-startup-listing"){const statusValue=el.dataset.status;if(!["published","removed"].includes(statusValue))return;void performLiveAction(()=>window.TFNBackend.reviewStartupListing(id,statusValue),statusValue==="published"?"Launchpad listing approved and published.":"Launchpad listing rejected.",{refresh:true});return;}
 if(a==="message-match"){if(!state.liveMode||!(state.datingMatches||[]).includes(id))return;void (async()=>{try{const conversationId=await window.TFNBackend.startConversation(id,"dating");await window.TFNBackend.refreshWorkspace();state.activeChat=conversationId;state.inboxTab="dating";setView("messages");}catch(error){toast(error?.message||"Could not open this Dating conversation.");}})();return;}
 if(a==="create-post"){createPost();return;}
 if(a==="upload-clip"){openClipComposer();return;}
 if(a==="like"){const p=state.posts.find(x=>x.id===id);if(p){if(state.liveMode){void performLiveAction(()=>window.TFNBackend.togglePostReaction(p.id,p.liked),"Reaction updated.");return;}p.liked=!p.liked;p.likes+=p.liked?1:-1;save();render();}return;}
 if(a==="save-post"){const p=state.posts.find(x=>x.id===id);if(p){p.saved=!p.saved;save();render();}return;}
 if(a==="comment"){const f=document.querySelector(`.inline-comment[data-id="${CSS.escape(id)}"]`);if(f){f.hidden=!f.hidden;f.querySelector("input")?.focus();}return;}
 if(a==="share"){navigator.clipboard?.writeText(location.href.split("#")[0]+"#post-"+id).then(()=>toast("Post link copied.")).catch(()=>toast("Use your browser's share menu."));return;}
 if(a==="connect"){const target=people.find(x=>x.id===id);if(!target||!mayConnectTo(target)){toast("This account can be followed, but direct connection requests are not available from this role.");return;}if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createConnectionRequest(id),"Connection request sent.");return;}state.connections=state.connections.includes(id)?state.connections.filter(x=>x!==id):[...state.connections,id];save();render();toast("Connection request saved in this preview.");return;}
 if(a==="join-community"){const joined=state.joined.includes(id);if(state.liveMode){void performLiveAction(()=>window.TFNBackend.toggleCommunityMembership(id,joined),joined?"You left the community.":"You joined the community.");return;}state.joined=joined?state.joined.filter(x=>x!==id):[...state.joined,id];save();render();return;}
 if(a==="event-rsvp"){const ev=allEvents().find(x=>x.id===id);const registered=(state.rsvps||[]).includes(id),waitlisted=(state.eventWaitlists||[]).includes(id);if(state.liveMode){void performLiveAction(async()=>{if(registered||waitlisted){await window.TFNBackend.cancelEvent(id);}else{const result=await window.TFNBackend.registerEvent(id);if(result==="waitlisted")toast("The event is full. You are on the waitlist.");}},registered||waitlisted?"Your event registration was updated.":"Your event registration was saved.");return;}if(registered){state.rsvps=state.rsvps.filter(x=>x!==id);state.eventWaitlists=(state.eventWaitlists||[]).filter(x=>!(x.eventId===id&&x.member===state.profile.name));toast("Registration cancelled in this preview.");}else if(ev&&ev.attendees>=ev.capacity){state.eventWaitlists=state.eventWaitlists||[];if(!state.eventWaitlists.some(x=>x.eventId===id&&x.member===state.profile.name))state.eventWaitlists.push({eventId:id,member:state.profile.name,createdAt:new Date().toLocaleString()});toast("Event is full. You have been added to the local waitlist.");}else{state.rsvps.push(id);toast("RSVP saved in this local preview.");}save();render();return;}
 if(a==="event-detail"){const ev=allEvents().find(x=>x.id===id);if(ev)modal(esc(ev.title),`<p>${esc(ev.tag||"TFN event")} · ${esc(ev.type)} · ${esc(ev.location)}</p><p>${esc(ev.host)} · ${esc(ev.time)}</p><p>${typeof ev.attendees==="number"?ev.attendees+" / "+(ev.capacity??"—")+" registered": "Registration details are shown when you reserve a spot."}</p><div class="privacy-callout"><b>Attendance is yours to control.</b><p>Check-in will not make you discoverable unless you choose to be.</p></div>`,"Close","event-detail-form");return;}
 if(a==="apply"){const item=allOpportunities().find(x=>x.id===id);if(!item){toast("This opportunity is no longer available.");return;}if(state.applied.includes(id)){toast("Your application is already on file.");return;}modal("Apply to "+esc(item.title),'<p>'+esc(item.org)+' · '+esc(item.kind)+'</p><label class="field-label">Why are you a good fit?<textarea name="note" rows="4" maxlength="1200" required placeholder="Share a short introduction and relevant experience."></textarea></label><label class="field-label">Relevant link (optional)<input name="link" type="url" placeholder="Portfolio / LinkedIn / work sample"></label>',"Submit application","apply-form");document.querySelector("#apply-form").dataset.opportunityId=id;return;}
 if(a==="save"){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];save();render();return;}
 if(a==="match-mode"){state.matchMode=el.dataset.mode;save();render();return;}
 if(a==="match-interest"){if(state.liveMode){if(!state.datingEnabled){toast("Enable Dating before expressing interest.");return;}void (async()=>{try{const matchId=await window.TFNBackend.expressDatingInterest(id);await window.TFNBackend.refreshWorkspace();toast(matchId?"It's mutual. You have a new Dating match.":"Interest sent privately. A match happens only if they are interested too.");}catch(error){toast(error?.message||"Could not send interest.");}})();return;}state.matchLikes=state.matchLikes||[];if(!state.matchLikes.includes(id))state.matchLikes.push(id);save();render();toast("Interest saved. A match only happens after mutual interest.");return;}
 if(a==="match-pass"){state.matchPasses=state.matchPasses||[];if(!state.matchPasses.includes(id))state.matchPasses.push(id);render();return;}
 if(a==="inbox-tab"){state.inboxTab=el.dataset.tab;const f=state.conversations.filter(c=>state.inboxTab==="all"||c.context===state.inboxTab);state.activeChat=f[0]?.id||"";save();render();return;}
 if(a==="open-chat"){state.activeChat=id;save();render();return;}
 if(a==="message-person"){const p=people.find(x=>x.id===id);if(p){if(!mayMessagePerson(p)){toast(state.liveMode?"An accepted connection is required before messaging this member.":"Direct messages to restricted-role accounts are not available from Startup Enthusiast.");return;}if(state.liveMode){void (async()=>{try{const conversationId=await window.TFNBackend.startConversation(id,"professional");await window.TFNBackend.refreshWorkspace();state.activeChat=conversationId;state.inboxTab="all";render();setView("messages");}catch(error){toast(error?.message||"Could not open this conversation.");}})();return;}let c=state.conversations.find(x=>x.name===p.name);if(!c){c={id:"local-"+id,name:p.name,context:"professional",preview:"Start a conversation",time:"Now",initials:p.initials,messages:[]};state.conversations.unshift(c);}state.activeChat=c.id;state.inboxTab="all";save();setView("messages");}return;}
 if(a==="edit-profile"){editProfile();return;}
 if(a==="request-role"){
  const organizations=state.verifiedOrganizations||[];
  const roleOptions=rolesRequest().map(role=>'<option>'+esc(role)+'</option>').join("");
  const organizationFields=organizations.length
    ?'<label class="field-label">Verified institution<select name="organizationId"><option value="">Choose an institution (E-Cell only)</option>'+organizations.map(org=>'<option value="'+esc(org.id)+'">'+esc(org.name)+'</option>').join("")+'</select></label><label class="field-label">Supporting evidence link (E-Cell only)<input name="evidenceUrl" type="url" placeholder="Institution page or verification document"></label>'
    :'<p class="muted-copy">E-Cell access requires an institution verified by TFN. No verified institution is currently available to select.</p>';
  const body='<label class="field-label">Role<select name="role">'+roleOptions+'</select></label>'+organizationFields+'<label class="field-label">Why do you need this role?<textarea name="reason" rows="4" required minlength="10" maxlength="3000"></textarea></label><p class="muted-copy">Restricted role access is granted only after supporting evidence and TFN review.</p>';
  modal("Request another role",body,"Submit request","role-request-form");return;
 }
 if(a==="edit-startup"){modal("Edit startup profile",`<label class="field-label">Startup name<input name="company" value="${esc(state.profile.company)}" required></label><label class="field-label">One-line description<input name="tagline" maxlength="180"></label><label class="field-label">Website<input name="website" type="url" value="${esc(state.profile.website)}"></label>`,"Save startup","startup-form");return;}
 if(a==="team-manage"){toast("Team invites require organization permission services.");return;}
 if(a==="host-event"){modal("Host an event",`<label class="field-label">Event name<input name="title" required></label><label class="field-label">Format<select name="format"><option>Online</option><option>In person</option><option>Hybrid</option></select></label><label class="field-label">Date<input name="date" type="date" required></label><label class="field-label">Capacity<input name="capacity" type="number" min="1" value="100"></label><label class="field-label">Description<textarea name="description" rows="3"></textarea></label>`,"Save event draft","event-form");return;}
 if(a==="post-opportunity"){modal("Create an opportunity",`<label class="field-label">Opportunity title<input name="title" required></label><label class="field-label">Type<select name="kind"><option>Hiring</option><option>Funding</option><option>Program</option><option>Collaboration</option></select></label><label class="field-label">Description<textarea name="description" rows="4" required></textarea></label><label class="field-label">Location<input name="location"></label>`,"Save draft","opportunity-form");return;}
 if(a==="create-community"){modal("Propose a community",`<label class="field-label">Community name<input name="name" required></label><label class="field-label">Purpose<textarea name="description" rows="4" required></textarea></label><label class="field-label">Topic<input name="topic"></label>`,"Submit proposal","community-form");return;}
 if(a==="submit-startup"){modal("Submit to Launchpad",'<p class="muted-copy">Listings are reviewed before they appear publicly on TFN.</p><label class="field-label">Listing type<select name="kind"><option>Startup</option><option>Product</option></select></label><label class="field-label">Name<input name="name" required minlength="2" maxlength="120"></label><label class="field-label">Description<textarea name="description" rows="4" required minlength="10" maxlength="3000"></textarea></label><label class="field-label">Category / sector<input name="category" maxlength="120" placeholder="Fintech, ClimateTech, SaaS…"></label><label class="field-label">Stage<input name="stage" maxlength="60" placeholder="Idea, MVP, Pre-seed, Seed…"></label><label class="field-label">Location<input name="location" maxlength="120"></label><label class="field-label">Website<input name="website" type="url" maxlength="300" placeholder="https://"></label>',"Submit for review","listing-form");return;}
if(a==="startup-detail"){const item=allStartups().find(x=>x.id===id);if(item)modal(esc(item.name),'<p>'+esc(item.category||item.listingType||'Startup')+' · '+esc(item.stage||'Stage not specified')+' · '+esc(item.location||'Location not specified')+'</p><p>'+esc(item.description)+'</p>'+(item.website?'<p><a href="'+esc(item.website)+'" target="_blank" rel="noopener noreferrer">Visit website ↗</a></p>':'')+'<p>Founder: '+esc(item.founder||'TFN member')+'</p><p>Status: '+esc(item.status||'Published')+'</p>',"Close","startup-detail-form");return;}
 if(a==="settings-tab"){document.querySelectorAll(".settings-nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===el.dataset.tab));document.querySelector("#settings-content").innerHTML=renderSettingsTab(el.dataset.tab);return;}
 if(a==="feed-tab"){state.feedTab=el.dataset.tab||"for-you";render();return;}
 if(a==="discover-filter"){state.filters.discover=el.dataset.filter;save();render();return;}
 if(a==="event-filter"){state.filters.event=el.dataset.filter;save();render();return;}
 if(a==="opportunity-filter"){state.filters.opportunity=el.dataset.filter;save();render();return;}
 if(a==="ask-prompt"){const i=document.querySelector("#ask-form input");if(i){i.value=el.dataset.prompt;i.focus();}return;}
 if(a==="ask-question"){modal("Ask the ecosystem",`<label class="field-label">Your question<textarea name="post" rows="4" required></textarea></label>`,"Publish question","post-create-form");return;}
 if(a==="search-topic"){state.search=el.dataset.topic.replace("#","");setView("discover");return;}
 if(a==="icp"){modal("ICP clarity canvas",`<label class="field-label">Who is your ideal customer?<textarea name="customer" rows="2"></textarea></label><label class="field-label">What problem are they solving?<textarea name="problem" rows="2"></textarea></label><label class="field-label">What do they use today?<textarea name="alternative" rows="2"></textarea></label><label class="field-label">Why will they switch?<textarea name="reason" rows="2"></textarea></label>`,"Save canvas","generic-modal-form");return;}
 if(a==="weekly-review"){modal("Founder weekly review",`<label class="field-label">One outcome that matters<input name="outcome" required></label><label class="field-label">Top priorities<textarea name="priorities" rows="3"></textarea></label><label class="field-label">Current blockers<textarea name="blockers" rows="3"></textarea></label><label class="field-label">Decisions to make<textarea name="decisions" rows="3"></textarea></label>`,"Save review","generic-modal-form");return;}
 if(a==="module-create"){toast("Create workflow will be enabled with the relevant role permission.");return;}
 if(a==="module-item"){modal(esc(el.dataset.title),`<p>Workspace detail preview. Production actions will be permission-checked and recorded in an audit trail.</p>`,"Close","module-item-form");return;}
 if(a==="close-modal"){if(el.classList.contains("modal-backdrop")&&event.target!==el)return;closeModal();return;}
 if(a==="toast"){toast(el.dataset.message||"Saved in this preview.");return;}
});
function rolesRequest(){return ["Founder","Investor / VC","Incubator","E-Cell","Organization","Professional / Service Provider"].filter(r=>r!==state.activeRole);}
document.addEventListener("change",e=>{
 const el=e.target;
 if(el.id==="clip-file"){
  const file=el.files&&el.files[0],preview=document.querySelector("#clip-upload-preview");
  pendingClipUrl="";
  if(!file||!preview)return;
  if(!file.type.startsWith("video/")){preview.innerHTML="<span>Please choose a video file.</span>";return;}
  if(file.size>50*1024*1024){preview.innerHTML="<span>This preview is limited to 50 MB. Choose a smaller clip.</span>";el.value="";return;}
  pendingClipUrl=URL.createObjectURL(file);
  preview.innerHTML='<video src="'+esc(pendingClipUrl)+'" controls autoplay muted playsinline></video>';
  return;
 }
 if(el.matches("[data-setting]")){
  const group=el.dataset.group,key=el.dataset.setting;
  if(state.liveMode&&group==="dating"){
   const previous=Boolean(state.datingEnabled),profile=state.datingProfile||{};
   el.disabled=true;
   void (async()=>{try{const saved=await window.TFNBackend.saveDatingProfile({displayName:profile.display_name||state.profile.name,bio:profile.bio||"",location:profile.location||state.profile.location,interests:profile.interests||[],discoverable:el.checked});state.datingProfile=saved;state.datingEnabled=Boolean(saved.discoverable);render();toast(state.datingEnabled?"Dating is enabled. You are discoverable to opted-in members.":"Dating is turned off. Your Dating profile is hidden.");}catch(error){el.checked=previous;toast(error?.message||"Could not update Dating privacy.");}finally{el.disabled=false;}})();return;
  }
  if(state.liveMode&&group==="notify"){
   const next={...state.notify,[key]:el.checked};el.disabled=true;
   void (async()=>{try{await window.TFNBackend.saveNotificationPreferences(next);state.notify=next;toast("Notification preference saved.");}catch(error){el.checked=!el.checked;toast(error?.message||"Could not save notification preference.");}finally{el.disabled=false;}})();return;
  }
  if(state.liveMode&&group==="privacy"){toast("This privacy option is not configurable on live accounts yet.");el.checked=Boolean(state.privacy[key]);return;}
  if(group==="dating"){state.datingEnabled=el.checked;state.privacy.showDating=el.checked;}else state[group][key]=el.checked;
  save();toast("Preference saved in this preview.");
 }
 if(el.id==="profile-visibility"){
  const oldValue=state.privacy.profile,value=el.value;
  if(state.liveMode){el.disabled=true;void (async()=>{try{await window.TFNBackend.saveProfile({...state.profile,visibility:value});state.privacy.profile=value;toast("Profile visibility updated.");}catch(error){el.value=oldValue;toast(error?.message||"Could not update profile visibility.");}finally{el.disabled=false;}})();return;}
  state.privacy.profile=value;save();
 }
});
async function performLiveAction(work,successMessage,{close=false,control=null,refresh=true}={}){
 if(!state.liveMode)return false;
 if(!window.TFNBackend?.isLive?.()){toast("Your TFN session is not active. Sign in again.");return true;}
 const original=control?.textContent;
 if(control){control.disabled=true;control.setAttribute("aria-busy","true");if(original)control.textContent="Please wait…";}
 try{
  await work();
  if(refresh)await window.TFNBackend.refreshWorkspace();
  if(close)closeModal();
  toast(successMessage);
 }catch(error){
  console.error("TFN live action:",error);
  toast(error?.message||"That action could not be completed. Please try again.");
 }finally{
  if(control){control.disabled=false;control.removeAttribute("aria-busy");if(original)control.textContent=original;}
 }
 return true;
}
document.addEventListener("submit",e=>{
 const f=e.target;
 if(f.id==="search-form"){e.preventDefault();state.search=f.q.value.trim();setView("discover");return;}
 if(f.id==="notifications-form"){e.preventDefault();closeModal();return;}
 if(f.id==="report-form"){e.preventDefault();const type=f.dataset.targetType,target=f.dataset.targetId,reason=String(new FormData(f).get("reason")||""),details=String(new FormData(f).get("details")||"");if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createReport(type,target,reason,details),"Report submitted privately.",{close:true,refresh:true});}else{state.reportedThreads=state.reportedThreads||[];state.reportedThreads.push({targetType:type,targetId:target,reason,details});save();closeModal();toast("Report recorded in this preview.");}return;}
 if(f.id==="dating-profile-form"){e.preventDefault();const d=new FormData(f),payload={displayName:String(d.get("displayName")||""),bio:String(d.get("bio")||""),location:String(d.get("location")||""),interests:String(d.get("interests")||"").split(",").map(x=>x.trim()).filter(Boolean),discoverable:d.get("discoverable")==="on"};if(state.liveMode){void (async()=>{try{const saved=await window.TFNBackend.saveDatingProfile(payload);await window.TFNBackend.refreshWorkspace();state.datingProfile=saved;state.datingEnabled=Boolean(saved.discoverable);closeModal();render();toast("Dating profile saved. Your discoverability choice is active.");}catch(error){toast(error?.message||"Could not save Dating profile.");}})();}else{state.datingProfile={...payload,display_name:payload.displayName,discoverable:payload.discoverable};state.datingEnabled=payload.discoverable;save();closeModal();render();toast("Dating profile saved in this preview.");}return;}
 if(f.id==="clip-upload-form"){e.preventDefault();const file=f.clip.files&&f.clip.files[0];if(!file||!pendingClipUrl)return;const caption=String(f.caption.value||"").trim();if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createClip(file,caption),"Your clip is live for TFN members.",{close:true,refresh:true});return;}clipPreviews.unshift({id:"clip-"+Date.now(),name:state.profile.name,caption,src:pendingClipUrl});pendingClipUrl="";closeModal();render();toast("Clip preview added in this browser. Sign in to share it with members.");return;}
 if(f.id==="post-form"){e.preventDefault();const text=String(f.post.value||"").trim();if(!text)return;if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createPost(text),"Your post is live.",{refresh:true});return;}state.posts.unshift({id:"local-"+Date.now(),name:state.profile.name,role:state.profile.headline,time:"Just now",text,tags:["Community"],likes:0,comments:0,liked:false,saved:false});save();render();toast("Post added to this local preview.");return;}
 if(f.dataset.form==="comment"){e.preventDefault();const p=state.posts.find(x=>x.id===f.dataset.id),text=String(f.comment.value||"").trim();if(p&&text){if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createComment(p.id,text),"Comment published.",{refresh:true});return;}p.comments++;state.postComments[f.dataset.id]=state.postComments[f.dataset.id]||[];state.postComments[f.dataset.id].push({id:"cm-"+Date.now(),name:state.profile.name,text,time:"Just now"});save();render();toast("Comment published in this local preview.");}return;}
 if(f.dataset.form==="message"){e.preventDefault();const c=state.conversations.find(x=>x.id===f.dataset.id),text=String(f.message.value||"").trim();if(c&&text){if(state.liveMode){void performLiveAction(()=>window.TFNBackend.sendMessage(c.id,text),"Message sent.",{refresh:true});return;}c.messages.push({from:"me",text});c.preview=text;c.time="Now";save();render();}return;}
 if(f.id==="ask-form"){e.preventDefault();const q=f.question.value.trim(),out=document.querySelector("#ask-output");out.insertAdjacentHTML("beforeend",`<div class="ask-message mine"><div><p>${esc(q)}</p></div></div><div class="ask-message"><span>✧</span><div><b>A useful place to start</b><p>Clarify the outcome, identify the person or resource you need, and use Discover, Connect or Opportunities to move it forward. This preview does not query private member data or a live AI service.</p></div></div>`);f.reset();out.scrollTop=out.scrollHeight;return;}
 if(f.id==="role-form"){e.preventDefault();const nextRole=String(new FormData(f).get("role")||"");if(!roles[nextRole]||(window.TFNBackend?.canUseRole&&!window.TFNBackend.canUseRole(nextRole))){toast("This workspace is not assigned to your TFN account.");closeModal();return;}state.activeRole=nextRole;state.matchMode="professional";save();closeModal();setView("home");toast("Workspace changed.");return;}
 if(f.id==="profile-form"){
  e.preventDefault();
  const d=new FormData(f),updated={};
  for(const k of ["name","headline","location","about","website"])updated[k]=String(d.get(k)||"").trim();
  if(state.liveMode){
   void (async()=>{const submit=f.querySelector('button[type="submit"],button:not([type])');if(submit){submit.disabled=true;submit.textContent="Saving…";}try{
    await window.TFNBackend.saveProfile(updated);
    state.profile={...state.profile,...updated};closeModal();render();toast("Your TFN profile is saved.");
   }catch(error){console.error("TFN profile save:",error);toast(error?.message||"Could not save your profile. Please retry.");}
   finally{if(submit){submit.disabled=false;submit.textContent="Save profile";}}})();
   return;
  }
  state.profile={...state.profile,...updated};save();closeModal();render();toast("Profile saved in this browser preview.");return;
 }
 if(f.id==="post-create-form"){e.preventDefault();const d=new FormData(f),text=String(d.get("post")||"").trim();if(!text)return;if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createPost(text),"Your post is live.",{close:true});return;}state.posts.unshift({id:"local-"+Date.now(),name:state.profile.name,role:state.profile.headline,time:"Just now",text,tags:["Community"],likes:0,comments:0,liked:false,saved:false});save();closeModal();setView("social");toast("Published in the local preview.");return;}
 if(f.id==="runway-form"){e.preventDefault();const d=new FormData(f);state.tools.cash=Number(d.get("cash"))||0;state.tools.burn=Number(d.get("burn"))||0;state.tools.team=Number(d.get("team"))||0;save();render();return;}
 if(f.id==="dilution-form"){e.preventDefault();const d=new FormData(f),pre=Number(d.get("pre")),inv=Number(d.get("investment")),pct=pre>0&&inv>=0?inv/(pre+inv)*100:0;document.querySelector("#dilution-result").innerHTML=`<strong>${pct.toFixed(1)}%</strong><span>indicative investor ownership</span>`;return;}
 if(f.id==="startup-form"){e.preventDefault();const d=new FormData(f);state.profile.company=String(d.get("company")||state.profile.company);state.profile.website=String(d.get("website")||"");save();closeModal();render();return;}
 if(f.id==="listing-form"&&state.liveMode){e.preventDefault();e.stopImmediatePropagation();const d=new FormData(f),payload={kind:String(d.get("kind")||"Startup"),name:String(d.get("name")||""),description:String(d.get("description")||""),category:String(d.get("category")||""),stage:String(d.get("stage")||""),location:String(d.get("location")||""),website:String(d.get("website")||"")};void performLiveAction(()=>window.TFNBackend.createStartupListing(payload),"Your Launchpad listing is submitted for review.",{close:true,refresh:true});return;}
 if(["listing-form","generic-modal-form"].includes(f.id)){e.preventDefault();closeModal();toast("Draft captured in this browser preview.");return;}
});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();document.querySelector(".search-bar input")?.focus();}if(e.key==="Escape")closeModal();});

// -----------------------------------------------------------------------------
// TFN Main completion layer: working local demo workflows and role boundaries.
// All browser-local data is illustrative. Production authorization is server-side.
// -----------------------------------------------------------------------------
function isOpenCommunityRole(){return state.activeRole==="Startup Enthusiast";}
function mayConnectTo(person){
 if(!person||(state.blockedMembers||[]).includes(person.name))return false;
 if(state.liveMode){
  if(typeof person.isRestrictedRole!=="boolean")return false;
  return isOpenCommunityRole()?!person.isRestrictedRole:person.isRestrictedRole;
 }
 return !isOpenCommunityRole()||person.kind==="Startup Enthusiast";
}
function mayMessagePerson(person){
 if(!mayConnectTo(person))return false;
 if(state.liveMode)return (state.connections||[]).includes(person.id);
 return true;
}
function allEvents(){return [...events,...(state.customEvents||[])];}
function allOpportunities(){return [...opportunities,...(state.customOpportunities||[])];}
function allCommunities(){return [...communities,...(state.customCommunities||[])];}
function allStartups(){return state.liveMode?liveStartups:[...startups,...(state.customStartups||[])];}
function escapeKind(kind){return String(kind||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function roleCanManageEvents(){return ["Founder","Investor / VC","Incubator","E-Cell","Organization","TFN Admin"].includes(state.activeRole);}
function roleCanPostOpportunity(){return ["Founder","Investor / VC","Incubator","E-Cell","Organization","Professional / Service Provider","TFN Admin"].includes(state.activeRole);}
function roleCanCreateCommunity(){return ["Founder","Incubator","E-Cell","Organization","TFN Admin"].includes(state.activeRole);}
function localId(prefix){return prefix+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);}
function addAudit(action,detail){state.auditLog=state.auditLog||[];state.auditLog.unshift({id:localId("audit"),action,detail,by:state.profile.name,role:state.activeRole,at:new Date().toISOString()});state.auditLog=state.auditLog.slice(0,200);}
function statusChip(status){const color=status==="Approved"||status==="Published"||status==="Active"?"green":status==="Rejected"?"": "amber";return chip(status,color);}
function renderPersonCard(p){
 const followed=(state.follows||[]).includes(p.id);
 const connected=(state.connections||[]).includes(p.id);
 const pending=(state.outgoingRequests||[]).some(request=>request.recipient_id===p.id);
 const allowed=mayConnectTo(p);
 const connectLabel=connected?"✓ Connected":pending?"Request pending":"+ Connect";
 return '<article class="person-card panel"><div class="person-cover '+escapeKind(p.kind)+'"></div><div class="person-body">'+avatar(p.name,"avatar-large")+
 '<div class="person-type">'+chip(p.kind)+(p.verified===false?"":chip("Verified","green"))+'</div>'+
 '<h3>'+esc(p.name)+'</h3><p class="person-role">'+esc(p.role)+'</p><p class="person-bio">'+esc(p.bio)+'</p>'+
 '<div class="tag-row">'+(p.tags||[]).map(chip).join("")+'</div><div class="person-meta"><span>⌖ '+esc(p.place||"")+'</span>'+(p.mutual?'<span>'+p.mutual+' mutual connections</span>':'')+'</div>'+
 '<div class="person-actions"><button class="btn '+(followed?"btn-outline":"btn-primary")+' full" data-action="follow-person" data-id="'+esc(p.id)+'">'+(followed?"✓ Following":"＋ Follow")+'</button>'+
 (allowed?'<button class="btn '+(connected||pending?"btn-outline":"btn-dark")+' full" data-action="connect" data-id="'+esc(p.id)+'" '+(connected||pending?"disabled":"")+'>'+connectLabel+'</button>':'<span class="permission-note">Follow and comment publicly. Direct connection is restricted across these role types.</span>')+
 (mayMessagePerson(p)?'<button class="icon-outline" data-action="message-person" data-id="'+esc(p.id)+'" aria-label="Message '+esc(p.name)+'">✉</button>':'')+
 '</div></div></article>';
}

function postCard(p){
 const comments=(state.postComments&&state.postComments[p.id])||[];
 return '<article class="post-card panel" id="post-'+esc(p.id)+'"><div class="post-head">'+avatar(p.name)+
 '<div class="post-author"><b>'+esc(p.name)+' '+chip("✓","verified")+'</b><small>'+esc(p.role)+' · '+esc(p.time)+'</small></div>'+
 '<button class="more-icon" data-action="post-menu" data-id="'+esc(p.id)+'" aria-label="Post options">•••</button></div>'+
 (p.kind&&p.kind!=="Post"?'<span class="post-kind">'+esc(p.kind)+'</span>':'')+
 '<p class="post-copy">'+esc(p.text)+'</p><div class="post-tags">'+(p.tags||[]).map(t=>chip("#"+t,"tag-chip")).join("")+'</div>'+
 '<div class="post-stats"><span>'+p.likes+' appreciations</span><span>'+Math.max(p.comments||0,comments.length)+' comments</span></div>'+
 '<div class="post-actions"><button class="'+(p.liked?"selected":"")+'" data-action="like" data-id="'+esc(p.id)+'">♡ <span>'+(p.liked?"Appreciated":"Appreciate")+'</span></button>'+
 '<button data-action="comment" data-id="'+esc(p.id)+'">▢ <span>Comment</span></button><button data-action="share" data-id="'+esc(p.id)+'">↗ <span>Share</span></button>'+
 '<button class="'+(p.saved?"selected":"")+'" data-action="save-post" data-id="'+esc(p.id)+'">♧ <span>'+(p.saved?"Saved":"Save")+'</span></button></div>'+
 (comments.length?'<div class="comment-thread">'+comments.map(c=>'<div class="comment-item">'+avatar(c.name,"avatar-small")+'<div><b>'+esc(c.name)+'</b><p>'+esc(c.text)+'</p><small>'+esc(c.time)+'</small></div></div>').join("")+'</div>':'')+
 '<form class="inline-comment" data-form="comment" data-id="'+esc(p.id)+'" hidden><input name="comment" maxlength="400" placeholder="Add a thoughtful comment…" required><button class="btn btn-dark btn-small">Send</button></form></article>';
}
function renderDiscover(){
 const q=(state.search||"").toLowerCase();
 const all=people.filter(p=>(p.name+" "+p.role+" "+p.bio+" "+(p.tags||[]).join(" ")+" "+(p.place||"")).toLowerCase().includes(q));
 const list=all.filter(p=>state.filters.discover==="All"||p.kind===state.filters.discover);
 const startupHits=allStartups().filter(s=>(s.name+" "+s.category+" "+s.description+" "+s.founder+" "+s.tags.join(" ")).toLowerCase().includes(q));
 const opportunityHits=allOpportunities().filter(o=>(o.title+" "+o.org+" "+o.kind+" "+o.desc+" "+o.location).toLowerCase().includes(q));
 const communityHits=allCommunities().filter(c=>(c.name+" "+c.desc+" "+c.topic).toLowerCase().includes(q));
 const filters=["All","Startup Enthusiast","Founder","Investor","Incubator","E-Cell","Professional"];
 return heading("EXPLORE THE ECOSYSTEM","Find people worth knowing.","Discover founders, investors, builders, organizations and ideas across TFN.",chip(list.length+" profiles"))+
 '<div class="filter-toolbar"><div class="filter-pills">'+filters.map(f=>'<button class="'+(state.filters.discover===f?"active":"")+'" data-action="discover-filter" data-filter="'+esc(f)+'">'+esc(f)+'</button>').join("")+'</div><span class="muted-copy">Discovery respects role eligibility, profile visibility and privacy settings.</span></div>'+
 '<div class="section-title"><div><h2>People</h2><p>Follow anyone whose work you want to keep up with.</p></div></div>'+
 '<div class="people-grid">'+(list.map(renderPersonCard).join("")||'<div class="empty-state panel">No matching people in this filter.</div>')+'</div>'+
 (q?'<div class="discovery-results">'+
 '<div class="section-title"><div><h2>Startups & products</h2><p>Search results across Launchpad.</p></div></div><div class="startup-grid">'+startupHits.map(s=>'<article class="startup-card panel"><div class="startup-top"><span class="startup-mark '+esc(s.tone||"apricot")+'">'+esc(s.mark||ini(s.name))+'</span>'+statusChip(s.status||"Published")+'</div><span class="eyebrow">'+esc(s.category||s.kind||"Startup")+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p><button class="text-link" data-action="startup-detail" data-id="'+esc(s.id)+'">View listing →</button></article>').join("")+'</div>'+
 '<div class="section-title"><div><h2>Opportunities</h2><p>Jobs, funding, programs and collaborations.</p></div></div><div class="opportunity-list">'+opportunityHits.map(o=>'<article class="opportunity-row panel"><div class="opp-icon">✳</div><div class="opp-body"><div class="eyebrow">'+esc(o.kind)+'</div><h3>'+esc(o.title)+'</h3><b>'+esc(o.org)+'</b><p>'+esc(o.desc)+'</p></div><button class="btn btn-outline" data-action="apply" data-id="'+esc(o.id)+'">View / apply</button></article>').join("")+'</div>'+
 '<div class="section-title"><div><h2>Communities</h2><p>Spaces around shared interests.</p></div></div><div class="community-grid">'+communityHits.map(c=>'<article class="community-card panel"><div class="community-body"><h3>'+esc(c.name)+'</h3><p>'+esc(c.desc)+'</p><button class="btn btn-outline full" data-action="join-community" data-id="'+esc(c.id)+'">'+(state.joined.includes(c.id)?"✓ Joined":"Join community")+'</button></div></article>').join("")+'</div></div>':'');
}
function renderConnect(){
 const connected=people.filter(person=>(state.connections||[]).includes(person.id));
 const followed=people.filter(person=>(state.follows||[]).includes(person.id));
 const incoming=state.incomingRequests||[];
 const outgoing=state.outgoingRequests||[];
 const requests=incoming.length
  ?'<section class="panel admin-queue">'+section("Connection requests","Accept or decline each request.")+
   incoming.map(request=>{
    const person=people.find(item=>item.id===request.sender_id);
    const name=person?.name||"TFN member";
    const role=person?.role||"Member";
    return '<div class="review-row"><span>↗</span><div><b>'+esc(name)+'</b><small>'+esc(role)+' · Wants to connect</small></div><button class="btn btn-outline btn-small" data-action="connection-respond" data-decision="declined" data-id="'+esc(request.id)+'">Decline</button><button class="btn btn-primary btn-small" data-action="connection-respond" data-decision="accepted" data-id="'+esc(request.id)+'">Accept</button></div>';
   }).join("")+'</section>'
  :'';
 const pending=outgoing.length
  ?'<p class="small-note">'+outgoing.length+' connection request'+(outgoing.length===1?"":"s")+' awaiting a response.</p>'
  :'';
 return heading("TFN CONNECT","Relationships, not just contacts.","Warm introductions, shared context and a network you can grow with.",btn("Find people ↗","go-discover"))+
  requests+pending+
  '<section class="connect-hero panel"><div><span class="eyebrow">THE HUMAN NETWORK</span><h2>Every great journey<br>has a few great people.</h2><p>Build professional relationships with intent. Remember how you met and where you can help.</p></div><div class="connect-number"><b>'+connected.length+'</b><span>connections</span></div></section>'+
  '<div class="widget-grid"><section class="panel widget-card"><span class="eyebrow">YOUR CONNECTIONS</span><h3>'+connected.length+' people in your network</h3><p>Accepted relationships and warm introductions appear here.</p></section><section class="panel widget-card"><span class="eyebrow">FOLLOWING</span><h3>'+followed.length+' profiles followed</h3><p>Keep up with public founder and ecosystem updates without requiring a direct connection.</p></section></div>'+
  (connected.length?'<div class="people-grid">'+connected.map(person=>'<article class="person-card panel"><div class="person-cover '+escapeKind(person.kind)+'"></div><div class="person-body">'+avatar(person.name,"avatar-large")+'<h3>'+esc(person.name)+'</h3><p>'+esc(person.role)+'</p><button class="btn btn-outline full" data-action="message-person" data-id="'+esc(person.id)+'">Message</button></div></article>').join("")+'</div>':'<div class="empty-state panel"><span class="empty-icon">↗</span><h3>Your network starts with one conversation.</h3><p>Discover people who share your interests, then send a connection request with a thoughtful note.</p>'+btn("Discover people","go-discover")+'</div>')+
  '<div class="privacy-callout panel"><b>Networking with context</b><p>Event co-attendance never automatically creates a connection. You decide who enters your network.</p></div>';
}

function renderEvents(){
 const now=Date.now();
 const list=allEvents()
  .filter(event=>!event.startsAt||new Date(event.startsAt).getTime()>=now)
  .filter(event=>state.filters.event==="All"||event.type===state.filters.event);
 return heading("TFN EVENTS","Meet beyond the screen.","Discover founder meetups, investor sessions, workshops and ecosystem gatherings.",roleCanManageEvents()?btn("+ Host an event","host-event"):chip("Discover & RSVP"))+
  '<section class="events-hero panel"><div><span class="eyebrow">SHOW UP. CONNECT. BUILD.</span><h2>Make room for<br>the right conversations.</h2><p>Find your next room, mentor or collaborator.</p></div><div class="events-date">'+new Date().getFullYear()+'<br><strong>TOGETHER</strong></div></section>'+
  '<div class="filter-toolbar"><div class="filter-pills">'+["All","Online","In person","Hybrid"].map(filter=>'<button class="'+(state.filters.event===filter?"active":"")+'" data-action="event-filter" data-filter="'+filter+'">'+filter+'</button>').join("")+'</div>'+chip(state.liveMode?"Live events":"Preview events")+'</div>'+
  (list.length?'<div class="event-list">'+list.map(event=>{
   const registered=(state.rsvps||[]).includes(event.id);
   const waitlisted=(state.eventWaitlists||[]).includes(event.id);
   const status=registered?"Registered":waitlisted?"Waitlisted":"Available";
   const capacity=typeof event.attendees==="number"?event.attendees+" / "+(event.capacity??"—")+" registered":"Registration details shown at RSVP";
   return '<article class="event-row panel"><div class="event-date"><b>'+esc(event.day)+'</b><span>'+esc(event.month)+'</span></div><div class="event-info"><span class="eyebrow">'+esc(event.tag||"TFN event")+'</span><h3>'+esc(event.title)+'</h3><p>'+esc(event.type)+' · '+esc(event.location)+' · '+esc(event.time)+'</p><small>Hosted by '+esc(event.host)+' · '+esc(capacity)+'</small>'+(event.description?'<p>'+esc(event.description)+'</p>':'')+'</div><div class="event-actions">'+chip(status,registered||waitlisted?"green":"")+'<button class="btn '+(registered||waitlisted?"btn-outline":"btn-primary")+'" data-action="event-rsvp" data-id="'+esc(event.id)+'">'+(registered?"Cancel registration":waitlisted?"Leave waitlist":"Reserve spot")+'</button><button class="text-link" data-action="event-detail" data-id="'+esc(event.id)+'">Details →</button></div></article>';
  }).join("")+'</div>':'<div class="empty-state panel"><span class="empty-icon">▦</span><h3>No upcoming events yet.</h3><p>New events will appear here once an organizer publishes them.</p></div>')+
  '<div class="privacy-callout panel"><b>Attendance is yours to control.</b><p>Hosts see the registration data needed to run an event. Attendee visibility is controlled by each member. Check-in does not automatically create connections or expose hidden attendance.</p></div>';
}

function renderCommunities(){
 const list=allCommunities();
 return heading("TFN COMMUNITIES","Find your people.","Focused spaces for candid conversations, shared learning and peer support.",roleCanCreateCommunity()?btn("+ Propose a community","create-community"):chip("Join open communities"))+
  '<section class="community-hero panel"><span class="eyebrow">GROW TOGETHER</span><h2>Progress is a team sport.</h2><p>Join spaces built around the journeys and questions that bring us together.</p><label class="community-search">⌕ <input id="community-search" placeholder="Search communities…" aria-label="Search communities"></label></section>'+
  (list.length?'<div class="community-grid">'+list.map(community=>'<article class="community-card panel"><div class="community-art '+esc(community.tone||"peach")+'"><span>'+esc(community.art||ini(community.name))+'</span></div><div class="community-body">'+chip(community.topic||"Community")+'<h3>'+esc(community.name)+'</h3><small>'+(community.members?esc(community.members)+" members":(state.liveMode?"Community":"New community"))+'</small><p>'+esc(community.desc||community.description||"")+'</p><div class="community-footer"><button class="btn '+(state.joined.includes(community.id)?"btn-outline":"btn-primary")+' full" data-action="join-community" data-id="'+esc(community.id)+'">'+(state.joined.includes(community.id)?"✓ Joined":"Join community →")+'</button></div></div></article>').join("")+'</div>':'<div class="empty-state panel"><span class="empty-icon">◎</span><h3>Good communities start with good questions.</h3><p>There are no published communities to show yet. Be the first to propose one.</p></div>');
}

function renderOpportunities(){
 const list=allOpportunities().filter(item=>state.filters.opportunity==="All"||item.kind===state.filters.opportunity);
 return heading("TFN OPPORTUNITIES","The next move could be here.","Find jobs, capital, programs and collaborations across the ecosystem.",roleCanPostOpportunity()?btn("+ Post opportunity","post-opportunity"):chip("Explore opportunities"))+
  '<div class="opportunity-intro"><h2>Opportunity meets preparation.</h2><p>Relevant paths for founders, talent, investors and ecosystem builders.</p></div>'+
  '<div class="filter-toolbar"><div class="filter-pills">'+["All","Hiring","Funding","Program","Collaboration"].map(filter=>'<button class="'+(state.filters.opportunity===filter?"active":"")+'" data-action="opportunity-filter" data-filter="'+filter+'">'+filter+'</button>').join("")+'</div><span class="muted-copy">'+(state.liveMode?"Published opportunities":"Preview listings · Role-aware visibility")+'</span></div>'+
  (list.length?'<div class="opportunity-list">'+list.map(item=>{
   const applied=(state.applied||[]).includes(item.id);
   const saveButton=state.liveMode?"":'<button class="bookmark" data-action="save" data-id="'+esc(item.id)+'">'+(state.saved.includes(item.id)?"▣":"♧")+'</button>';
   return '<article class="opportunity-row panel"><div class="opp-icon">'+(item.kind==="Funding"?"₹":item.kind==="Hiring"?"↗":item.kind==="Program"?"✦":"◎")+'</div><div class="opp-body"><div class="eyebrow">'+esc(item.kind)+' · '+esc(item.posted||"Just added")+'</div><h3>'+esc(item.title)+'</h3><b>'+esc(item.org||state.profile.name)+'</b><p>'+esc(item.desc)+'</p><div class="tag-row">'+(item.tags||[]).map(chip).join("")+chip("⌖ "+(item.location||"India"))+'</div></div><div class="opp-actions">'+saveButton+'<button class="btn '+(applied?"btn-outline":"btn-primary")+'" data-action="apply" data-id="'+esc(item.id)+'" '+(applied?"disabled":"")+'>'+(applied?"Application sent ✓":"View & apply →")+'</button></div></article>';
  }).join("")+'</div>':'<div class="empty-state panel"><span class="empty-icon">✳</span><h3>No opportunities match this filter.</h3><p>Check back as founders, investors and ecosystem partners publish new openings.</p></div>');
}

function renderLaunchpad(){
 return heading("TFN LAUNCHPAD","Ideas deserve a place to be discovered.","Explore startups and products built by founders across the ecosystem.",state.activeRole==="Founder"||state.activeRole==="Organization"||state.activeRole==="TFN Admin"?btn("+ Submit startup","submit-startup"):chip("Founder showcase"))+
 '<section class="launch-hero panel"><div><span class="eyebrow">BUILT BY THE ECOSYSTEM</span><h2>From first idea<br>to real-world impact.</h2><p>A living showcase of startups, products and ambitious teams.</p></div><div class="launch-seal">BUILD<br><strong>01</strong></div></section>'+
 '<div class="startup-grid">'+allStartups().map(s=>'<article class="startup-card panel"><div class="startup-top"><span class="startup-mark '+esc(s.tone||"apricot")+'">'+esc(s.mark||ini(s.name))+'</span>'+statusChip(s.status||"Published")+'</div><span class="eyebrow">'+esc(s.category||s.kind||"Startup")+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p><div class="tag-row">'+(s.tags||[]).map(chip).join("")+'</div><div class="startup-bottom"><span>'+esc(s.stage||"Early stage")+' · '+esc(s.location||"India")+'</span><button class="text-link" data-action="startup-detail" data-id="'+esc(s.id)+'">View startup →</button></div></article>').join("")+'</div>';
}
function renderApprovals(){
 const requests=state.roleRequests||[];
 const pending=requests.filter(request=>request.status==="Pending");
 return heading("TFN ADMIN","Role approvals","Review eligibility and verify role applications.")+
  '<section class="panel admin-queue">'+section("Pending requests","Approve only when the role and evidence meet TFN requirements.")+
  (pending.length?pending.map(request=>'<div class="review-row"><span>✓</span><div><b>'+esc(request.role)+' · '+esc(request.name)+'</b><small>'+esc(request.reason)+' · '+esc(request.createdAt)+'</small></div>'+statusChip(request.status)+'<button class="btn btn-outline btn-small" data-action="role-request-detail" data-id="'+esc(request.id)+'">Review</button></div>').join(""):'<div class="empty-state"><h3>No pending role requests</h3><p>New applications will appear here when members request a restricted workspace.</p></div>')+
  '</section>'+ (state.liveMode?'<p class="small-note">Approvals are saved to TFN Main and audited by the database.</p>':'<section class="privacy-callout panel"><b>Security rule</b><p>This preview does not grant roles. Production approvals are server-authorized and audited.</p></section>');
}
function renderAdmin(){
 if(state.liveMode){
  const pending=(state.roleRequests||[]).filter(request=>request.status==="Pending").length;
  const openReports=(state.moderationReports||[]).length;
  const metrics=[
   ["Pending role requests",String(pending),"awaiting TFN review"],
   ["Open content reports",String(openReports),"private safety queue"],
   ["Visible member profiles",String(people.length),"within your discovery scope"],
   ["Published posts",String(state.posts.length),"currently visible"]
  ];
  return heading("TFN CONTROL ROOM","Trust is the product.","Review access, protect members and keep the ecosystem healthy.")+
   '<div class="metric-grid">'+metrics.map(m=>metric(...m)).join("")+'</div>'+
   '<div class="admin-grid"><section class="panel admin-queue">'+section("Needs your attention","Live access and member-safety signals.")+
   '<div class="review-row"><span>✓</span><div><b>Role applications</b><small>'+pending+' pending requests</small></div><button class="text-link" data-view="approvals">Review →</button></div>'+
   '<div class="review-row"><span>⚑</span><div><b>Content reports</b><small>'+openReports+' reports awaiting review</small></div><button class="text-link" data-view="moderation">Open queue →</button></div>'+
   '<div class="review-row"><span>♧</span><div><b>Member notifications</b><small>In-app notifications are generated for messages, connection requests and post activity.</small></div><button class="text-link" data-view="settings">Preferences →</button></div></section>'+
   '<section class="panel widget-card"><span class="eyebrow">PLATFORM PRINCIPLE</span><h3>Least privilege by default.</h3><p>Role approval, report resolution and privileged actions are enforced by the database and recorded in an audit trail.</p><button class="text-link" data-view="approvals">Open role approvals →</button></section></div>';
 }
 return heading("TFN CONTROL ROOM","Trust is the product.","Review access, protect members and keep the ecosystem healthy.")+
  '<div class="metric-grid">'+metric("Role requests",String((state.roleRequests||[]).filter(x=>x.status==="Pending").length),"awaiting review")+metric("Content reports",String((state.reportedThreads||[]).length),"preview-only queue")+metric("Verified organizations",String((state.verifiedOrganizations||[]).length),"available to review")+'</div>'+
  '<div class="admin-grid"><section class="panel admin-queue">'+section("Needs your attention","Preview workspace; no real moderation actions are taken.")+
  '<div class="review-row"><span>✓</span><div><b>Role applications</b><small>'+(state.roleRequests||[]).filter(x=>x.status==="Pending").length+' pending requests</small></div><button class="text-link" data-view="approvals">Review →</button></div>'+
  '<div class="review-row"><span>⚑</span><div><b>Content reports</b><small>Preview-only moderation queue</small></div><button class="text-link" data-view="moderation">Open queue →</button></div></section>'+
  '<section class="panel widget-card"><span class="eyebrow">PLATFORM PRINCIPLE</span><h3>Least privilege by default.</h3><p>Role approval and moderation actions require a server-authorized TFN Admin account.</p></section></div>';
}
function renderModeration(){
 if(!state.liveMode)return heading('TFN ADMIN','Moderation & Launchpad review','Preview reports are not connected to the live review system.')+'<div class="empty-state panel"><h3>Admin access required</h3><p>Sign in with an approved TFN Admin account to access moderation and listing reviews.</p></div>';
 if(state.activeRole!=='TFN Admin')return heading('ACCESS RESTRICTED','Moderation queue','Only TFN Admin and approved moderators can review member reports and startup submissions.')+'<div class="empty-state panel"><h3>Admin access required</h3><p>This route does not grant privileges. Switch to an approved admin workspace.</p></div>';
 const reports=state.moderationReports||[];
 const submissions=(liveStartups||[]).filter(item=>item.status==='pending_review'||item.status==='draft');
 const reportRows=reports.length?reports.map(report=>'<article class="review-row moderation-row"><span>⚑</span><div><b>'+esc(report.targetType)+' · '+esc(report.reason)+'</b><small>'+esc(report.details||'No additional details')+' · '+esc(report.createdAt)+'</small><small>Reference: '+esc(report.targetId)+'</small></div>'+statusChip(report.status)+'<div class="moderation-actions"><button class="btn btn-outline btn-small" data-action="review-report" data-status="reviewing" data-id="'+esc(report.id)+'">Reviewing</button><button class="btn btn-outline btn-small" data-action="review-report" data-status="dismissed" data-id="'+esc(report.id)+'">Dismiss</button><button class="btn btn-primary btn-small" data-action="review-report" data-status="actioned" data-id="'+esc(report.id)+'">Actioned</button></div></article>').join(''):'<div class="empty-state"><h3>No open reports</h3><p>New member reports will appear here.</p></div>';
 const listingRows=submissions.length?submissions.map(item=>'<article class="review-row moderation-row"><span>◇</span><div><b>'+esc(item.name)+'</b><small>'+esc(item.category||item.listingType||'Startup')+' · '+esc(item.stage||'Stage not specified')+' · '+esc(item.location||'Location not specified')+'</small><small>'+esc(item.description)+'</small></div>'+statusChip('Pending review')+'<div class="moderation-actions"><button class="btn btn-outline btn-small" data-action="review-startup-listing" data-status="removed" data-id="'+esc(item.id)+'">Reject</button><button class="btn btn-primary btn-small" data-action="review-startup-listing" data-status="published" data-id="'+esc(item.id)+'">Approve</button></div></article>').join(''):'<div class="empty-state"><h3>No Launchpad submissions waiting</h3><p>New founder submissions will appear here.</p></div>';
 return heading('TFN ADMIN','Moderation & Launchpad review','Review reports privately and approve public startup listings. Every decision is audited by TFN Main.',chip((reports.length+submissions.length)+' items'))+
  '<section class="panel admin-queue">'+section('Member safety reports','Triage and resolve reports from the TFN community.')+reportRows+'</section>'+
  '<section class="panel admin-queue">'+section('Launchpad submissions','Only approved listings become visible to the TFN community.')+listingRows+'</section>';
}

const previousRenderPage=renderPage;
renderPage=function(){
 if(view==="approvals")return renderApprovals();
 if(view==="admin")return renderAdmin();
 if(view==="moderation")return renderModeration();
 return previousRenderPage();
};
// Finish the local-demo submissions that previously only dismissed their forms.
document.addEventListener("submit",function(e){
 const f=e.target;
 if(!f||!f.id)return;
 const d=new FormData(f);
 if(f.id==="apply-form"){
  e.preventDefault();
  const opportunityId=f.dataset.opportunityId;
  if(!opportunityId){toast("Opportunity could not be found.");return;}
  const note=String(d.get("note")||"").trim(),link=String(d.get("link")||"").trim();
  if(state.liveMode){void performLiveAction(()=>window.TFNBackend.applyOpportunity(opportunityId,note,link),"Application submitted successfully.",{close:true});return;}
  state.applicationSubmissions=state.applicationSubmissions||[];
  state.applicationSubmissions.unshift({id:localId("application"),opportunityId,applicant:state.profile.name,role:state.activeRole,note,link,status:"Submitted",createdAt:new Date().toLocaleString()});
  state.applied=[...new Set([...state.applied,opportunityId])];addAudit("opportunity_application_submitted",opportunityId);save();closeModal();setView("opportunities");toast("Application submitted in this local preview.");return;
 }
 if(f.id==="event-form"){
  e.preventDefault();
  const date=String(d.get("date")||""),time=String(d.get("time")||"18:00");
  const dateObj=date?new Date(date+"T"+time+":00+05:30"):null;
  const title=String(d.get("title")||"").trim();
  if(!title||!date||!dateObj||Number.isNaN(dateObj.getTime())){toast("Add a valid event name, date and start time.");return;}
  const format=String(d.get("format")||"Online");
  const location=String(d.get("location")||"To be announced").trim();
  const capacity=Number(d.get("capacity"))||100;
  const description=String(d.get("description")||"").trim();
  if(state.liveMode){
   void performLiveAction(()=>window.TFNBackend.createEvent({title,format,location,startsAt:dateObj.toISOString(),capacity,description}),"Event submitted for TFN review.",{close:true});
   return;
  }
  const ev={id:localId("event"),day:String(dateObj.getDate()).padStart(2,"0"),month:dateObj.toLocaleString("en",{month:"short"}).toUpperCase(),title,type:format,location,host:state.profile.name,time:time,attendees:0,capacity,tag:"Community event",price:"Free",description,status:"Pending review",createdBy:state.profile.name};
  state.customEvents.unshift(ev);save();closeModal();setView("events");toast("Event draft saved locally. Production publishing needs organizer verification and review.");
  return;
 }
 if(f.id==="opportunity-form"){
  e.preventDefault();
  const item={kind:String(d.get("kind")||"Hiring"),title:String(d.get("title")||"").trim(),org:state.profile.company||state.profile.name,location:String(d.get("location")||"India").trim(),description:String(d.get("description")||"").trim()};
  if(!item.title||!item.description){toast("Add a title and description before submitting.");return;}
  if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createOpportunity(item),"Opportunity submitted for TFN review.",{close:true});return;}
  const preview={id:localId("opp"),...item,desc:item.description,tags:[],posted:"Just added",status:"Pending review",createdBy:state.profile.name};
  state.customOpportunities.unshift(preview);save();closeModal();setView("opportunities");toast("Opportunity saved locally and marked for review.");
  return;
 }
 if(f.id==="community-form"){
  e.preventDefault();
  const item={name:String(d.get("name")||"").trim(),description:String(d.get("description")||"").trim(),topic:String(d.get("topic")||"Community").trim()};
  if(!item.name||!item.description){toast("Add a name and purpose for your community.");return;}
  if(state.liveMode){void performLiveAction(()=>window.TFNBackend.createCommunity(item),"Community proposal submitted for TFN review.",{close:true});return;}
  const preview={id:localId("community"),name:item.name,desc:item.description,topic:item.topic,members:"1",art:ini(item.name),tone:"peach",status:"Pending review",createdBy:state.profile.name};
  state.customCommunities.unshift(preview);save();closeModal();setView("communities");toast("Community proposal saved locally for review.");
  return;
 }
 if(f.id==="listing-form"){
  e.preventDefault();
  const item={id:localId("startup"),name:String(d.get("name")||"").trim(),kind:String(d.get("kind")||"Startup"),category:String(d.get("kind")||"Startup"),description:String(d.get("description")||"").trim(),founder:state.profile.name,stage:"Early stage",location:"India",mark:ini(String(d.get("name")||"TFN")),tone:"apricot",tags:[],status:"Pending review"};
  if(item.name&&item.description){state.customStartups.unshift(item);save();closeModal();setView("launchpad");toast("Launchpad submission saved locally for review.");}
  return;
 }
 if(f.id==="role-request-form"){
  e.preventDefault();
  const role=String(d.get("role")||""),reason=String(d.get("reason")||"").trim();
  if(!role||!reason){toast("Choose a role and explain why you need it.");return;}
  if(state.liveMode){const organizationId=String(d.get("organizationId")||""),evidenceUrl=String(d.get("evidenceUrl")||"").trim();void performLiveAction(()=>window.TFNBackend.submitRoleApplication(role,reason,organizationId,evidenceUrl),"Role request submitted for administrator review.",{close:true});return;}
  state.roleRequests.unshift({id:localId("role"),role,name:state.profile.name,reason,status:"Pending",createdAt:new Date().toLocaleString()});addAudit("role_request_submitted",role);save();closeModal();toast("Role request submitted in the local preview.");
  return;
 }
 if(f.id==="new-message-form"){
  e.preventDefault();
  const person=people.find(p=>p.id===String(d.get("person")||""));
  const context=String(d.get("context")||"professional");
  if(!person){toast("Choose an eligible TFN member.");return;}
  if(!mayMessagePerson(person)){toast("An accepted connection is required before messaging this member.");return;}
  if(state.liveMode){
   void (async()=>{try{
    const conversationId=await window.TFNBackend.startConversation(person.id,context);
    await window.TFNBackend.refreshWorkspace();
    state.activeChat=conversationId;state.inboxTab="all";render();setView("messages");closeModal();
   }catch(error){toast(error?.message||"Could not start this conversation.");}})();
   return;
  }
  const existing=state.conversations.find(c=>c.name===person.name&&c.context===context);
  let chat=existing;
  if(!chat){chat={id:localId("chat"),name:person.name,context,preview:"Start a conversation",time:"Now",initials:person.initials,messages:[]};state.conversations.unshift(chat);}
  state.activeChat=chat.id;state.inboxTab="all";save();closeModal();setView("messages");return;
 }
 if(f.id==="post-create-form"){
  // The existing handler creates the post. This second guard only ensures the modal is closed
  // when invoked from the alternate question composer; the first handler remains authoritative.
  return;
 }
},false);
document.addEventListener("click",function(e){
 const el=e.target.closest("[data-action]");
 if(!el)return;
 const a=el.dataset.action,id=el.dataset.id;
 if(a==="connection-respond"){
  const decision=el.dataset.decision;
  if(!["accepted","declined"].includes(decision)){toast("Invalid connection decision.");return;}
  void performLiveAction(()=>window.TFNBackend.respondConnectionRequest(id,decision),decision==="accepted"?"Connection accepted.":"Request declined.");
  return;
 }
 if(a==="follow-person"){
  const person=people.find(p=>p.id===id);
  if(!person)return;
  state.follows=state.follows||[];
  const following=state.follows.includes(id);
  if(state.liveMode){void performLiveAction(()=>window.TFNBackend.toggleFollow(id,following),following?"You unfollowed "+person.name+".":"You are now following "+person.name+".");return;}
  state.follows=following?state.follows.filter(x=>x!==id):[...state.follows,id];
  save();render();toast(state.follows.includes(id)?"Following "+person.name+".":"Unfollowed "+person.name+".");return;
 }
 if(a==="new-message"){
  const eligible=people.filter(mayMessagePerson);
  if(!eligible.length){toast("No eligible members are available for a direct message from this role.");return;}
  modal("Start a conversation",'<label class="field-label">Choose a member<select name="person" required>'+eligible.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' — '+esc(p.role)+'</option>').join("")+'</select></label><label class="field-label">Conversation context<select name="context"><option value="professional">Professional</option><option value="social">Social</option></select></label><p class="muted-copy">Dating conversations begin only from a mutual Dating match. Startup Enthusiasts can directly message other Startup Enthusiasts, not restricted-role accounts.</p>',"Continue","new-message-form");return;
 }
 if(a==="view-person"){
  const p=people.find(x=>x.id===id);if(!p)return;
  modal(esc(p.name),'<p>'+esc(p.role)+' · '+esc(p.place)+'</p><p>'+esc(p.bio)+'</p><div class="tag-row">'+p.tags.map(chip).join("")+'</div><p>'+p.mutual+' mutual connections</p>',"Close","person-detail-form");return;
 }
 if(a==="post-menu"){
  modal("Post options",'<p class="muted-copy">Choose how you want to handle this post.</p><button type="button" class="btn btn-outline full" data-action="report-post" data-id="'+esc(id)+'">Report content</button><button type="button" class="btn btn-outline full" data-action="save-post" data-id="'+esc(id)+'">Save post</button>',"Done","post-menu-form");return;
 }
 if(a==="report-post"){
  openReportModal("post",id,"post");return;
 }
 if(a==="role-request-detail"){
  const r=(state.roleRequests||[]).find(x=>x.id===id);if(!r)return;
  modal("Review role request",'<p><b>'+esc(r.name)+'</b> requested <b>'+esc(r.role)+'</b>.</p><p>'+esc(r.reason)+'</p><p>Status: '+esc(r.status)+'</p><div class="modal-footer"><button type="button" class="btn btn-outline" data-action="reject-role" data-id="'+esc(id)+'">Reject</button><button type="button" class="btn btn-primary" data-action="approve-role" data-id="'+esc(id)+'">Approve application</button></div>'+(state.liveMode?'<p class="muted-copy">This decision is recorded in TFN Main with an audit event.</p>':'<p class="muted-copy">Preview only. No role is granted in this demo.</p>'),"Close","role-review-form");return;
 }
 if(a==="approve-role"||a==="reject-role"){
  const r=(state.roleRequests||[]).find(x=>x.id===id);if(!r)return;
  const decision=a==="approve-role"?"approved":"rejected";
  if(state.liveMode){void performLiveAction(()=>window.TFNBackend.reviewRoleApplication(id,decision),"Role application "+decision+".",{close:true});return;}
  r.status=decision==="approved"?"Approved":"Rejected";r.reviewedBy=state.profile.name;r.reviewedAt=new Date().toLocaleString();
  addAudit(a,r.role+" for "+r.name);save();closeModal();setView("approvals");toast("Request marked "+r.status.toLowerCase()+" in the local preview.");return;
 }
 if(a==="event-detail"){
  const ev=allEvents().find(x=>x.id===id);if(!ev)return;
  const checked=(state.checkedInEvents||[]).includes(id);
  const visibility=!!state.privacy.attendance;
  const description=ev.description?'<p>'+esc(ev.description)+'</p>':'';
  const owner=ev.createdBy===state.profile.name;
  modal(esc(ev.title),'<p>'+esc(ev.tag||"Event")+' · '+esc(ev.type)+' · '+esc(ev.location)+'</p><p>'+esc(ev.host)+' · '+esc(ev.time)+'</p><p>'+ev.attendees+' / '+ev.capacity+' registered · '+esc(ev.price)+'</p>'+description+
  '<div class="setting-row"><div><b>Show my attendance</b><small>Other members see your attendance only when you enable this preference.</small></div><label class="switch"><input type="checkbox" id="event-attendance-visibility" '+(visibility?"checked":"")+'><span></span></label></div>'+
  '<div class="privacy-callout"><b>Co-attendance is not a connection.</b><p>Check-in never automatically creates a follow, match or chat. QR validation requires the event service in production.</p></div>'+
  (owner?'<p class="muted-copy">Organizer preview · '+esc(ev.status||"Draft")+'</p>':'')+
  '<button type="button" class="btn btn-outline full" data-action="event-checkin" data-id="'+esc(id)+'">'+(checked?"✓ Checked in (demo)":"Check in (demo)")+'</button>',"Close","event-detail-form");return;
 }
 if(a==="event-checkin"){
  if(!state.rsvps.includes(id)){toast("Register for this event before check-in.");return;}
  state.checkedInEvents=state.checkedInEvents||[];
  if(!state.checkedInEvents.includes(id))state.checkedInEvents.push(id);
  addAudit("event_checkin_demo",id);save();closeModal();toast("Check-in recorded locally. A secure QR pass requires the event backend.");return;
 }
 if(a==="toggle-event-visibility"){
  state.privacy.attendance=!state.privacy.attendance;save();render();return;
 }
 if(a==="module-create"){
  if(view==="applications"||view==="approvals"){setView("approvals");return;}
  if(view==="events"){el.dataset.action="host-event";return;}
  if(view==="opportunities"){el.dataset.action="post-opportunity";return;}
  if(view==="communities"){el.dataset.action="create-community";return;}
  if(view==="launchpad"){el.dataset.action="submit-startup";return;}
  toast("This action will open the role-specific create flow in the next iteration.");return;
 }
 if(a==="toast" && el.dataset.message==="Show my event attendance")return;
});
document.addEventListener("change",function(e){
 const el=e.target;
 if(el&&el.id==="event-attendance-visibility"){state.privacy.attendance=!!el.checked;save();toast("Attendance visibility preference saved locally.");}
 if(el&&el.id==="community-search"){
  const q=el.value.toLowerCase();
  document.querySelectorAll(".community-card").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(q);});
 }
});

render();

// Final interaction handlers for local demo safety and role creation flows.
document.addEventListener("click",function(e){
 const el=e.target.closest("[data-action]");if(!el)return;
 const a=el.dataset.action,id=el.dataset.id;
 if(a==="host-event"){
  modal("Host an event",'<label class="field-label">Event name<input name="title" required maxlength="150"></label><label class="field-label">Format<select name="format"><option>Online</option><option>In person</option><option>Hybrid</option></select></label><label class="field-label">Date<input name="date" type="date" required></label><label class="field-label">Start time<input name="time" type="time"></label><label class="field-label">Location / venue<input name="location" placeholder="Virtual or venue address"></label><label class="field-label">Capacity<input name="capacity" type="number" min="1" max="100000" value="100"></label><label class="field-label">Description<textarea name="description" rows="3" maxlength="2000"></textarea></label><p class="muted-copy">The preview saves a local draft. Publishing, registrations, QR check-in, waitlists and reminders require the event service.</p>',"Save event draft","event-form");
  return;
 }
 if(a==="module-create"){
  if(view==="events"){modal("Host an event",'<label class="field-label">Event name<input name="title" required></label><label class="field-label">Format<select name="format"><option>Online</option><option>In person</option><option>Hybrid</option></select></label><label class="field-label">Date<input name="date" type="date" required></label><label class="field-label">Start time<input name="time" type="time"></label><label class="field-label">Location<input name="location"></label><label class="field-label">Capacity<input name="capacity" type="number" min="1" value="100"></label><label class="field-label">Description<textarea name="description" rows="3"></textarea></label>',"Save draft","event-form");return;}
  if(view==="opportunities"){modal("Create an opportunity",'<label class="field-label">Opportunity title<input name="title" required></label><label class="field-label">Type<select name="kind"><option>Hiring</option><option>Funding</option><option>Program</option><option>Collaboration</option></select></label><label class="field-label">Description<textarea name="description" rows="4" required></textarea></label><label class="field-label">Location<input name="location"></label>',"Save draft","opportunity-form");return;}
  if(view==="communities"){modal("Propose a community",'<label class="field-label">Community name<input name="name" required></label><label class="field-label">Purpose<textarea name="description" rows="4" required></textarea></label><label class="field-label">Topic<input name="topic"></label>',"Submit proposal","community-form");return;}
  if(view==="launchpad"){modal("Submit to Launchpad",'<label class="field-label">Listing type<select name="kind"><option>Startup</option><option>Product</option></select></label><label class="field-label">Name<input name="name" required></label><label class="field-label">Description<textarea name="description" rows="4" required></textarea></label>',"Save draft","listing-form");return;}
  if(view==="approvals"){setView("approvals");return;}
  toast("No create action is configured for this workspace surface yet.");return;
 }
 if(a==="chat-safety"){
  const chat=state.conversations.find(x=>x.id===id);if(!chat)return;
  const lastMessage=(chat.messages||[]).slice(-1)[0];
  modal("Conversation safety",'<p class="muted-copy">Conversation with '+esc(chat.name)+'.</p><button type="button" class="btn btn-outline full" data-action="report-conversation" data-id="'+esc(id)+'" '+(!lastMessage?.id?"disabled":"")+'>Report latest message</button><button type="button" class="btn btn-outline full" data-action="block-conversation" data-id="'+esc(id)+'">Block member</button><p class="muted-copy">Blocking prevents further discovery and protects the connection boundary. Reports are reviewed by TFN.</p>',"Close","chat-safety-form");return;
 }
 if(a==="block-conversation"){
  const chat=state.conversations.find(x=>x.id===id);if(!chat)return;
  if(state.liveMode&&chat.peerId){void (async()=>{try{await window.TFNBackend.blockMember(chat.peerId);await window.TFNBackend.refreshWorkspace();state.conversations=state.conversations.filter(c=>c.id!==id);closeModal();render();toast("Member blocked. They will no longer appear in discovery.");}catch(error){toast(error?.message||"Could not block this member.");}})();return;}
  state.blockedMembers=state.blockedMembers||[];if(!state.blockedMembers.includes(chat.name))state.blockedMembers.push(chat.name);
  addAudit("member_blocked_demo",chat.name);save();closeModal();render();toast("Member blocked in this local preview.");return;
 }
 if(a==="report-conversation"){
  const chat=state.conversations.find(x=>x.id===id),lastMessage=chat?.messages?.slice(-1)[0];if(!chat||!lastMessage?.id)return;
  openReportModal("message",lastMessage.id,"message");return;
 }
 if(a==="match-interest"){
  state.matchLikes=state.matchLikes||[];if(!state.matchLikes.includes(id))state.matchLikes.push(id);
  save();render();toast("Interest saved. A match only happens after mutual interest.");return;
 }
 if(a==="match-pass"){
  state.matchPasses=state.matchPasses||[];if(!state.matchPasses.includes(id))state.matchPasses.push(id);
  save();render();toast("Profile skipped in this preview.");return;
 }
});



function profileStrength(){
 const fields=[state.profile.name,state.profile.headline,state.profile.location,state.profile.about,state.profile.company,state.profile.website];
 return Math.round(fields.filter(value=>String(value||"").trim().length>0).length/fields.length*100);
}
function renderRight(){
 const suggestions=people.slice(0,3);
 const nextEvent=allEvents().find(event=>event.id==="e1")||allEvents()[0];
 const eventCard=nextEvent
  ? '<button class="rail-event panel" data-action="event-detail" data-id="'+esc(nextEvent.id)+'"><span class="date-block"><b>'+esc(nextEvent.day||"—")+'</b><small>'+esc(nextEvent.month||"NEXT")+'</small></span><span><b>'+esc(nextEvent.title)+'</b><small>'+esc(nextEvent.time||"Time to be confirmed")+' · '+esc(nextEvent.location||"Online")+'</small></span></button>'
  : '<div class="empty-state"><p>No upcoming events yet.</p></div>';
 return '<aside class="right-rail">'+
  '<div class="rail-intro"><span class="eyebrow">YOUR TFN SPACE</span><button class="text-link" data-view="profile">View profile ↗</button></div>'+
  '<section class="mini-profile panel"><div class="mini-cover '+esc(active().theme)+'"></div><div class="mini-profile-body">'+avatar(state.profile.name,"avatar-large")+'<b>'+esc(state.profile.name)+'</b><span>'+esc(state.profile.headline||"Add a headline to introduce yourself.")+'</span><div class="completion"><div><span>Profile strength</span><b>'+profileStrength()+'%</b></div><i><em style="width:'+profileStrength()+'%"></em></i></div><button class="text-link" data-action="edit-profile">Improve your profile →</button></div></section>'+
  '<section class="rail-section">'+section("Coming up","A reason to connect",'<button class="text-link" data-view="events">See all</button>')+eventCard+'</section>'+
  '<section class="rail-section">'+section("People to know","Follow or connect with intent",'<button class="text-link" data-view="discover">Explore</button>')+
  suggestions.map(function(person){
   const followed=(state.follows||[]).includes(person.id);
   const connected=(state.connections||[]).includes(person.id);
   let controls='<button class="round-add" data-action="follow-person" data-id="'+esc(person.id)+'" aria-label="'+(followed?"Unfollow ":"Follow ")+esc(person.name)+'">'+(followed?"✓":"＋")+'</button>';
   if(connected)controls+='<span class="connection-state">Connected</span>';
   else if(mayConnectTo(person))controls+='<button class="round-add" data-action="connect" data-id="'+esc(person.id)+'" aria-label="Connect with '+esc(person.name)+'">↗</button>';
   return '<div class="rail-person">'+avatar(person.name,"avatar-small")+'<span><b>'+esc(person.name)+'</b><small>'+esc(person.role)+'</small></span><div class="rail-person-actions">'+controls+'</div></div>';
  }).join("")+
  '</section><div class="rail-footer">A thoughtful network is built on trust, context and mutual respect.</div></aside>';
}


// Limited bridge for the authenticated backend. The app state remains private to this module.
window.TFN_APP = Object.freeze({
 applyAccount(profile, allowedRoles, authenticated=false) {
  const permitted = [...new Set((Array.isArray(allowedRoles) ? allowedRoles : []).filter(role => Object.prototype.hasOwnProperty.call(roles, role)))];
  state.profile = { ...state.profile, ...(profile || {}) };
  if (!permitted.length) permitted.push("Startup Enthusiast");
  if (!permitted.includes(state.activeRole)) state.activeRole = permitted[0];
  state.matchMode = "professional";
  if(authenticated){
   state.liveMode=true;
   people=[];liveStartups=[];communities=[];events=[];opportunities=[];
   state.posts=[];state.postComments={};state.connections=[];state.follows=[];state.joined=[];state.rsvps=[];
   state.eventWaitlists=[];state.applied=[];state.applicationSubmissions=[];state.conversations=[];state.activeChat="";
   state.incomingRequests=[];state.outgoingRequests=[];state.customEvents=[];state.customOpportunities=[];state.customCommunities=[];state.customStartups=[];
  }
  render();
 },
 applyLiveData(data) {
  people=Array.isArray(data.people)?data.people:[];
  liveStartups=Array.isArray(data.startupListings)?data.startupListings:[];
  communities=Array.isArray(data.communities)?data.communities:[];
  events=Array.isArray(data.events)?data.events:[];
  opportunities=Array.isArray(data.opportunities)?data.opportunities:[];
  state.liveMode=true;
  state.posts=data.posts||[];
  state.postComments=data.postComments||{};
  state.follows=data.follows||[];
  state.connections=data.connections||[];
  state.incomingRequests=data.incomingRequests||[];
  state.outgoingRequests=data.outgoingRequests||[];
  state.joined=data.joined||[];
  state.rsvps=data.rsvps||[];
  state.eventWaitlists=data.eventWaitlists||[];
  state.applied=data.applied||[];
  state.applicationSubmissions=data.applicationSubmissions||[];
  state.conversations=data.conversations||[];
  state.activeChat=data.activeChat||"";
  state.inboxTab="all";
  state.customEvents=[];state.customOpportunities=[];state.customCommunities=[];state.customStartups=[];
  state.roleRequests=data.roleRequests||[];state.verifiedOrganizations=data.verifiedOrganizations||[];
  state.notifications=data.notifications||[];
  state.notificationPreferences=data.notificationPreferences||null;
  if(data.notificationPreferences){const p=data.notificationPreferences;state.notify={connections:p.connection_updates!==false,events:p.event_updates!==false,opportunities:p.opportunity_updates!==false,community:p.community_updates!==false,email:p.email_digest===true};}
  state.blockedMemberIds=data.blockedMemberIds||[];
  state.datingProfile=data.datingProfile||null;
  state.datingEnabled=Boolean(data.datingProfile?.discoverable);
  state.datingCandidates=data.datingCandidates||[];
  state.datingMatches=data.datingMatches||[];
  state.moderationReports=data.moderationReports||[];
  render();
 },
 clearLiveData() {
  const profile={...state.profile};
  state={...structuredClone(defaults),profile,liveMode:true};
  state.posts=[];state.postComments={};state.connections=[];state.follows=[];state.joined=[];state.rsvps=[];
  state.eventWaitlists=[];state.applied=[];state.applicationSubmissions=[];state.conversations=[];
  state.incomingRequests=[];state.outgoingRequests=[];state.roleRequests=[];state.verifiedOrganizations=[];state.customEvents=[];state.customOpportunities=[];state.customCommunities=[];state.customStartups=[];state.notifications=[];state.blockedMemberIds=[];state.datingProfile=null;state.datingEnabled=false;state.datingCandidates=[];state.datingMatches=[];state.moderationReports=[];
  people=[];liveStartups=[];communities=[];events=[];opportunities=[];
  render();
 },
 resetPreview() {
  state=structuredClone(defaults);
  people=demoPeople.slice();liveStartups=[];communities=demoCommunities.slice();events=demoEvents.slice();opportunities=demoOpportunities.slice();
  render();
 },
 setRole(role) {
  if (!Object.prototype.hasOwnProperty.call(roles, role)) return false;
  if (window.TFNBackend?.canUseRole && !window.TFNBackend.canUseRole(role)) return false;
  state.activeRole = role; state.matchMode = "professional"; save(); render(); return true;
 },
 getActiveRole() { return state.activeRole; }
});
