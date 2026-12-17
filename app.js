const STORAGE_KEY = "tfn-main-demo-v1";

const seed = {
  posts: [
    {id: 1, name: "Aarav Mehta", role: "Founder, OrbitPay", initials: "AM", time: "18 min ago", text: "A reminder for every early-stage founder: your first 10 customers are not a growth problem. They are a listening opportunity. Sit with them, understand the workflow, and build what removes friction.", tags: ["Founders", "Building in public"], likes: 38, comments: 12, liked: false, saved: false},
    {id: 2, name: "Maya Kapoor", role: "Partner, Northstar Ventures", initials: "MK", time: "1 hr ago", text: "What is one metric you wish more seed-stage founders tracked before raising? For me, it is activation by cohort, not just total sign-ups.", tags: ["Fundraising", "Startups"], likes: 64, comments: 21, liked: false, saved: false},
    {id: 3, name: "Devansh Rao", role: "Community Lead, Launchpad Labs", initials: "DR", time: "3 hrs ago", text: "We are opening our next founder circle to climate-tech and deep-tech teams. Small group, honest conversations, and useful introductions. Details in Opportunities.", tags: ["Community", "DeepTech"], likes: 27, comments: 8, liked: false, saved: false}
  ],
  connections: [],
  joined: [],
  rsvps: [],
  applied: [],
  saved: [],
  messages: [
    {id:"m1", name:"Maya Kapoor", initials:"MK", preview:"Would love to learn more about your current thesis.", time:"10:42 AM", unread:2, messages:[{from:"them",text:"Hey! I came across your profile through the founder network."},{from:"me",text:"Great to connect. What are you exploring currently?"},{from:"them",text:"Would love to learn more about your current thesis."}]},
    {id:"m2", name:"Kabir Shah", initials:"KS", preview:"Sharing the event brief here.", time:"Yesterday", unread:0, messages:[{from:"them",text:"Sharing the event brief here."}]},
    {id:"m3", name:"Isha Verma", initials:"IV", preview:"Thanks for the introduction!", time:"Mon", unread:0, messages:[{from:"them",text:"Thanks for the introduction!"}]}
  ],
  profile: {name:"Your Name", headline:"Founder | Building something meaningful", location:"India", about:"Tell the ecosystem what you are building, what you care about, and where you could use help.", role:"Founder"},
  mode:"professional"
};
let state = loadState();
let page = "home";
let matchTab = "professional";
let activeChat = "m1";
let searchQuery = "";

function loadState(){ try { return {...seed, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")}; } catch { return structuredClone(seed); } }
function persist(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function esc(value=""){ return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function initials(name){ return name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase(); }
function avatar(name, cls="avatar"){ return `<span class="${cls}">${esc(initials(name))}</span>`; }
function navItem(id, label, icon){ return `<button class="nav-item ${page===id?"active":""}" data-nav="${id}"><span class="nav-icon">${icon}</span><span>${label}</span>${id==="messages"?'<i class="nav-dot"></i>':""}</button>`; }
function setPage(id){ page=id; window.scrollTo({top:0,behavior:"smooth"}); render(); }
function toast(message){ const el=document.querySelector("#toast"); if(!el)return; el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); }

const people = [
  {id:"p1",name:"Maya Kapoor",role:"Investor · Northstar Ventures",bio:"Backing ambitious founders in consumer, fintech and climate.",tags:["Early-stage","Fintech","Mumbai"],initials:"MK",type:"Investor"},
  {id:"p2",name:"Aarav Mehta",role:"Founder · OrbitPay",bio:"Building simple financial infrastructure for small businesses.",tags:["Fintech","B2B SaaS","Bengaluru"],initials:"AM",type:"Founder"},
  {id:"p3",name:"Isha Verma",role:"Founder · TerraLoop",bio:"Circular economy solutions for the next generation of cities.",tags:["ClimateTech","Impact","Delhi"],initials:"IV",type:"Founder"},
  {id:"p4",name:"Kabir Shah",role:"Program Director · AIC Launchpad",bio:"Helping early teams move from prototype to first customers.",tags:["Incubator","DeepTech","Pune"],initials:"KS",type:"Incubator"},
  {id:"p5",name:"Rhea Nair",role:"Talent Partner · BuildWorks",bio:"Connecting product and engineering talent with ambitious teams.",tags:["Talent","Hiring","Remote"],initials:"RN",type:"Professional"},
  {id:"p6",name:"Devansh Rao",role:"Community Lead · E-Cell Network",bio:"Building founder communities across university campuses.",tags:["E-Cell","Community","Jaipur"],initials:"DR",type:"E-Cell"}
];
const events = [
  {id:"e1",day:"22",month:"DEC",title:"The Founder Room: Building your first GTM engine",type:"Online · Founder session",host:"TFN Community",time:"6:00 PM IST",attendees:"128 attending",tag:"Founder learning"},
  {id:"e2",day:"08",month:"JAN",title:"Capital Connect: Investor office hours",type:"In-person · Bengaluru",host:"Northstar Ventures",time:"11:00 AM IST",attendees:"42 attending",tag:"Networking"},
  {id:"e3",day:"17",month:"JAN",title:"Campus to Company: E-Cell Summit",type:"Hybrid · Lucknow",host:"University Innovation Network",time:"10:00 AM IST",attendees:"210 attending",tag:"Ecosystem"}
];
const opportunities = [
  {id:"o1",kind:"Hiring",title:"Founding Product Designer",org:"OrbitPay",location:"Bengaluru · Hybrid",desc:"Work directly with the founding team to shape a new financial product.",tags:["Full-time","0–2 years"],posted:"2 days ago"},
  {id:"o2",kind:"Funding",title:"Pre-seed applications open",org:"Northstar Ventures",location:"India · Remote",desc:"Looking to back ambitious teams across fintech, climate and consumer.",tags:["Pre-seed","₹25L–₹2Cr"],posted:"4 days ago"},
  {id:"o3",kind:"Program",title:"DeepTech Founder Fellowship",org:"AIC Launchpad",location:"Pune · Hybrid",desc:"A 6-week support program for research-led teams preparing to pilot.",tags:["Cohort","Applications open"],posted:"1 week ago"},
  {id:"o4",kind:"Collaboration",title:"Looking for a growth partner",org:"TerraLoop",location:"Delhi · Flexible",desc:"Seeking a hands-on growth collaborator for a circular economy venture.",tags:["Collaboration","ClimateTech"],posted:"1 week ago"}
];
const communities = [
  {id:"c1",name:"Your Startup Is Cooked",members:"3.5k members",desc:"No-fluff conversations about the messy reality of building.",topic:"Founders",color:"peach"},
  {id:"c2",name:"The Cap Table",members:"1.2k members",desc:"Fundraising, term sheets, ownership and investor conversations.",topic:"Fundraising",color:"lavender"},
  {id:"c3",name:"AI Economy",members:"980 members",desc:"Builders exploring applied AI, agents and new business models.",topic:"AI & Tech",color:"mint"},
  {id:"c4",name:"FoundHers",members:"760 members",desc:"A supportive space for women building and backing companies.",topic:"Founders",color:"rose"}
];
const matches = [
  {id:"x1",name:"Ananya S.",role:"Founder · HealthTech",location:"Bengaluru",bio:"Building accessible diagnostics. Loves long walks, good books and conversations about big ideas.",tags:["Founder","HealthTech","Travel"],intent:"Romantic + Professional"},
  {id:"x2",name:"Rohan M.",role:"Product Lead · SaaS",location:"Mumbai",bio:"Curious by default. Building products by day, discovering new coffee spots by weekend.",tags:["Product","SaaS","Music"],intent:"Romantic"},
  {id:"x3",name:"Sana R.",role:"Investor · Consumer",location:"Delhi",bio:"Optimistic about people who build with empathy. Always up for a museum or a founder story.",tags:["Investor","Consumer","Art"],intent:"Professional"},
  {id:"x4",name:"Neil D.",role:"Founder · ClimateTech",location:"Pune",bio:"Working on a cleaner supply chain. Outside work: cycling, cooking and live music.",tags:["Founder","ClimateTech","Cycling"],intent:"Professional"}
];

function shell(content, title, subtitle=""){
  return `
  <div class="app-shell">
    <aside class="sidebar">
      <button class="brand" data-nav="home" aria-label="TFN home"><span class="brand-mark">TFN</span><span class="brand-line"></span><span class="brand-caption">THE FOUNDER NATION</span></button>
      <div class="workspace-label">YOUR ECOSYSTEM</div>
      <nav class="primary-nav">
        ${navItem("home","Home","⌂")}
        ${navItem("discover","Discover","⌕")}
        ${navItem("connect","Connect","↗")}
        ${navItem("match","Match","♡")}
        ${navItem("social","Social","▤")}
      </nav>
      <div class="workspace-label nav-spacer">BUILD & GROW</div>
      <nav class="primary-nav">
        ${navItem("launchpad","Launchpad","◈")}
        ${navItem("communities","Communities","◎")}
        ${navItem("events","Events","▦")}
        ${navItem("opportunities","Opportunities","✳")}
      </nav>
      <div class="workspace-label nav-spacer">STAY CONNECTED</div>
      <nav class="primary-nav">
        ${navItem("messages","Messages","▱")}
        ${navItem("live","Live","◉")}
        ${navItem("ask","Ask TFN","✧")}
      </nav>
      <div class="sidebar-bottom">
        <div class="sidebar-note"><span class="note-icon">✦</span><div><b>Your next move starts here.</b><small>Build relationships that move you forward.</small></div></div>
        <button class="profile-switch" data-nav="profile">${avatar(state.profile.name,"avatar avatar-small")}<span><b>${esc(state.profile.name)}</b><small>${esc(state.profile.role)} account</small></span><span class="more">•••</span></button>
      </div>
    </aside>
    <main class="main-column">
      <header class="topbar"><div class="mobile-brand"><span class="brand-mark">TFN</span><span class="brand-line"></span></div>
        <form class="global-search" id="global-search"><span>⌕</span><input name="q" placeholder="Search people, startups, events..." value="${esc(searchQuery)}"><kbd>⌘ K</kbd></form>
        <div class="top-actions"><button class="icon-btn" title="Help" data-nav="ask">?</button><button class="icon-btn notification" title="Notifications" data-action="notifications">♧<i></i></button>${avatar(state.profile.name,"avatar avatar-small")}</div>
      </header>
      <section class="page-content"><div class="page-heading"><div><div class="eyebrow">THE FOUNDER NATION <span> / </span> ${title.toUpperCase()}</div><h1>${title}</h1>${subtitle?'<p>'+subtitle+'</p>':""}</div>${page==="home"||page==="social"?'<button class="btn btn-primary" data-action="create-post">＋ Create a post</button>':""}</div>${content}</section>
      <footer class="mobile-nav">
        <button data-nav="home" class="${page==="home"?"active":""}">⌂<small>Home</small></button>
        <button data-nav="discover" class="${page==="discover"?"active":""}">⌕<small>Discover</small></button>
        <button data-nav="connect" class="${page==="connect"?"active":""}">↗<small>Connect</small></button>
        <button data-nav="messages" class="${page==="messages"?"active":""}">▱<small>Inbox</small></button>
        <button data-nav="profile" class="${page==="profile"?"active":""}">◯<small>Profile</small></button>
      </footer>
    </main>
    <aside class="rightbar">${rightRail()}</aside>
  </div><div id="toast" class="toast"></div>`;
}
function rightRail(){
  return `<div class="right-top"><span class="eyebrow">YOUR SPACE</span><button class="text-button" data-nav="profile">View profile ↗</button></div>
    <div class="mini-profile card"><div class="cover-art"></div><div class="mini-profile-body">${avatar(state.profile.name,"avatar avatar-large")}<b>${esc(state.profile.name)}</b><span>${esc(state.profile.headline)}</span><small>Complete your profile to get better introductions.</small><div class="progress"><i style="width:62%"></i></div><button class="text-button" data-nav="profile">Complete profile <span>→</span></button></div></div>
    <div class="rail-section"><div class="rail-heading"><b>Upcoming events</b><button class="text-button" data-nav="events">See all</button></div>${events.slice(0,2).map(e=>`<button class="rail-event" data-nav="events"><span class="date-tile"><b>${e.day}</b><small>${e.month}</small></span><span><b>${esc(e.title)}</b><small>${esc(e.time)} · ${esc(e.type.split(" · ")[0])}</small></span></button>`).join("")}</div>
    <div class="rail-section people-rail"><div class="rail-heading"><b>People to know</b><button class="text-button" data-nav="discover">Explore</button></div>${people.slice(0,3).map(p=>`<div class="rail-person">${avatar(p.name,"avatar avatar-small")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span><button class="round-plus" data-action="connect" data-id="${p.id}">${state.connections.includes(p.id)?"✓":"＋"}</button></div>`).join("")}</div>
    <div class="rail-footer">About TFN · Community guidelines · Privacy<br>© 2026 The Founder Nation</div>`;
}
function postCard(p){
  return `<article class="post-card card"><div class="post-head">${avatar(p.name)}<div class="post-author"><b>${esc(p.name)} <span class="verified">✓</span></b><small>${esc(p.role)} · ${esc(p.time)}</small></div><button class="more-button" aria-label="More">•••</button></div><p class="post-copy">${esc(p.text)}</p><div class="post-tags">${p.tags.map(t=>'<span>#'+esc(t)+'</span>').join("")}</div><div class="post-stats"><span>${p.likes} appreciations</span><span>${p.comments} comments</span></div><div class="post-actions"><button data-action="like" data-id="${p.id}" class="${p.liked?"selected":""}>♡ <span>${p.liked?"Appreciated":"Appreciate"}</span></button><button data-action="comment" data-id="${p.id}">▢ <span>Comment</span></button><button data-action="share" data-id="${p.id}">↗ <span>Share</span></button><button data-action="save-post" data-id="${p.id}" class="${p.saved?"selected":""}">♧ <span>${p.saved?"Saved":"Save"}</span></button></div><div class="comment-box" id="comment-${p.id}" hidden><input placeholder="Add a thoughtful comment..." aria-label="Comment"><button class="btn btn-dark btn-small" data-action="send-comment" data-id="${p.id}">Send</button></div></article>`;
}
function composer(){return `<form id="post-form" class="composer card"><div class="composer-row">${avatar(state.profile.name)}<input name="post" placeholder="Share an idea, ask for help, or celebrate a milestone..." required maxlength="600"></div><div class="composer-footer"><div><button type="button" class="subtle-action" data-action="composer-tag">＋ Add topic</button><span class="composer-hint">Be useful. Be human.</span></div><button class="btn btn-dark btn-small" type="submit">Post →</button></div></form>`;}
function feedPage(){
 const list=state.posts;
 return `<div class="feed-layout"><div class="feed-main"><div class="welcome-banner"><div><span class="eyebrow light">YOUR NETWORK, IN MOTION</span><h2>Good things happen<br>when founders connect.</h2><p>Ideas, people and opportunities to help you take the next step.</p><button class="btn btn-light" data-nav="discover">Explore your ecosystem ↗</button></div><div class="banner-orbit"><span>TFN</span><i></i><b></b><em></em></div></div>
 <div class="feed-tabs"><button class="active" data-action="feed-filter" data-filter="all">For you</button><button data-action="feed-filter" data-filter="following">Following</button><button data-action="feed-filter" data-filter="latest">Latest</button></div>${composer()}<div id="post-list">${list.map(postCard).join("")}</div></div><div class="feed-side"><div class="card side-prompt"><span class="prompt-symbol">✦</span><span class="eyebrow">A SMALL NUDGE</span><h3>Make one meaningful connection today.</h3><p>Start with someone whose work makes you curious.</p><button class="text-button" data-nav="connect">Find your people →</button></div><div class="card trending"><div class="rail-heading"><b>Trending conversations</b><span class="live-dot">Live</span></div>${["#BuildingInPublic","#Fundraising","#AIforBusiness","#FounderWellbeing"].map((t,i)=>`<button data-action="topic" data-topic="${t}"><b>${t}</b><small>${[248,186,142,96][i]} conversations this week</small></button>`).join("")}</div></div></div>`;
}
function discoverPage(){
 const q=searchQuery.toLowerCase();
 const filtered=people.filter(p=>(p.name+" "+p.role+" "+p.bio+" "+p.tags.join(" ")).toLowerCase().includes(q));
 return `<div class="filter-row"><div class="filter-pills"><button class="active">All</button><button>People</button><button>Startups</button><button>Investors</button><button>Communities</button></div><span class="muted-label">${filtered.length} suggested profiles</span></div><div class="people-grid">${filtered.map(p=>`<article class="person-card card"><div class="person-cover ${p.type.toLowerCase()}"></div><div class="person-body">${avatar(p.name,"avatar avatar-large")}<span class="type-pill">${esc(p.type)}</span><h3>${esc(p.name)} <span class="verified">✓</span></h3><p class="person-role">${esc(p.role)}</p><p class="person-bio">${esc(p.bio)}</p><div class="tag-row">${p.tags.map(t=>'<span>'+esc(t)+'</span>').join("")}</div><button class="btn ${state.connections.includes(p.id)?"btn-outline":"btn-primary"} full" data-action="connect" data-id="${p.id}">${state.connections.includes(p.id)?"✓ Connected":"＋ Connect"}</button></div></article>`).join("")||'<div class="empty-state card">No matches yet. Try a broader search.</div>'}</div>`;
}
function connectPage(){
 return `<div class="connect-hero card"><div><span class="eyebrow light">BEYOND THE CONTACT LIST</span><h2>Relationships are<br>the real network effect.</h2><p>Build meaningful professional relationships, keep track of introductions and remember the context behind every connection.</p></div><div class="connect-stat"><b>${state.connections.length}</b><span>connections made</span></div></div><div class="section-heading"><div><h2>People you may want to meet</h2><p>Suggested from shared interests and the startup ecosystem.</p></div><button class="text-button" data-nav="discover">Discover all →</button></div><div class="people-grid compact-grid">${people.slice(0,4).map(p=>`<article class="person-card card"><div class="person-cover ${p.type.toLowerCase()}"></div><div class="person-body">${avatar(p.name,"avatar avatar-large")}<h3>${esc(p.name)}</h3><p class="person-role">${esc(p.role)}</p><p class="person-bio">${esc(p.bio)}</p><button class="btn ${state.connections.includes(p.id)?"btn-outline":"btn-primary"} full" data-action="connect" data-id="${p.id}">${state.connections.includes(p.id)?"✓ Connected":"＋ Connect"}</button></div></article>`).join("")}</div><div class="card privacy-note"><span>◎</span><div><b>Introductions with context, not contact scraping.</b><p>Only people you choose to connect with become part of your network. Event attendance alone never creates a connection.</p></div></div>`;
}
function matchPage(){
 const romantic=matchTab==="romantic";
 const list=matches.filter(m=>romantic?m.intent.includes("Romantic"):m.intent.includes("Professional"));
 const seen=state.applied.filter(x=>x.startsWith("match-"));
 return `<div class="match-intro card"><div><span class="eyebrow light">MEET PEOPLE, WITH INTENTION</span><h2>Good connections<br>start with a little curiosity.</h2><p>Choose what kind of connection you are open to. Your mode controls who can discover you and how your profile is used.</p></div><div class="match-heart">♡</div></div><div class="mode-switch"><button data-action="match-tab" data-tab="professional" class="${!romantic?"active":""}">Professional</button><button data-action="match-tab" data-tab="romantic" class="${romantic?"active":""}">Dating</button></div><div class="mode-description"><b>${romantic?"Dating mode":"Professional mode"}</b><span>${romantic?"Explore romantic connections with other opted-in members. Your dating profile stays separate.":"Discover founders, collaborators, co-founders, mentors and hiring connections."}</span></div><div class="match-grid">${list.map(m=>`<article class="match-card card"><div class="match-art"><span class="match-avatar">${m.initials}</span><span class="match-distance">${esc(m.location)}</span></div><div class="match-body"><h3>${esc(m.name)}</h3><span class="person-role">${esc(m.role)}</span><p>${esc(m.bio)}</p><div class="tag-row">${m.tags.map(t=>'<span>'+esc(t)+'</span>').join("")}</div><div class="match-actions"><button class="btn btn-outline" data-action="match-pass" data-id="${m.id}">Pass</button><button class="btn btn-primary" data-action="match-like" data-id="${m.id}">♡ Interested</button></div></div></article>`).join("")}</div><div class="privacy-note card"><span>♧</span><div><b>Your modes have separate boundaries.</b><p>Dating activity, preferences and conversations are private to dating mode. A mutual match does not automatically create a professional connection. You control when a conversation changes context.</p></div></div>`;
}
function launchpadPage(){
 return `<div class="launch-hero card"><div><span class="eyebrow light">SHOW WHAT YOU'RE BUILDING</span><h2>From first idea<br>to real-world impact.</h2><p>Explore startups and products from across the TFN ecosystem.</p><button class="btn btn-light" data-action="submit-startup">＋ Submit your startup</button></div><div class="launch-graphic"><span>01</span><span>BUILD</span><i></i></div></div><div class="section-heading"><div><h2>Startups worth discovering</h2><p>Founder-led products, teams and ideas.</p></div><div class="filter-pills"><button class="active">Featured</button><button>Recently added</button></div></div><div class="startup-grid">${[{name:"OrbitPay",cat:"Fintech · B2B SaaS",desc:"Simplifying payments and cash flow for India's small businesses.",mark:"O",tag:"Fintech"},{name:"TerraLoop",cat:"ClimateTech · Circular economy",desc:"Making circular supply chains work at city scale.",mark:"T",tag:"Climate"},{name:"MediRoute",cat:"HealthTech · Access",desc:"Connecting local clinics with smarter diagnostic workflows.",mark:"M",tag:"Health"},{name:"Fieldnote",cat:"AgriTech · AI",desc:"Actionable farm insights for a more resilient food system.",mark:"F",tag:"AgriTech"}].map((s,i)=>`<article class="startup-card card"><div class="startup-top"><span class="startup-logo logo-${i}">${s.mark}</span><span class="type-pill">TFN Launchpad</span><button class="bookmark" data-action="save" data-id="startup-${i}">${state.saved.includes("startup-"+i)?"♧":"♧"}</button></div><span class="eyebrow">${s.cat}</span><h3>${s.name}</h3><p>${s.desc}</p><div class="startup-bottom"><span>${s.tag}</span><button class="text-button" data-action="startup-detail" data-id="${s.name}">View startup →</button></div></article>`).join("")}</div>`;
}
function communitiesPage(){
 return `<div class="community-hero card"><span class="eyebrow light">FIND YOUR PEOPLE</span><h2>Progress is a team sport.</h2><p>Join focused spaces for candid conversations, peer support and shared momentum.</p><div class="community-search"><span>⌕</span><input id="community-search" placeholder="Find a community..."></div></div><div class="section-heading"><div><h2>Communities to explore</h2><p>Spaces built around the journeys and questions that bring us together.</p></div></div><div class="community-grid">${communities.map(c=>`<article class="community-card card"><div class="community-art ${c.color}"><span>${c.name.split(" ").map(x=>x[0]).join("").slice(0,3)}</span></div><div class="community-body"><span class="type-pill">${c.topic}</span><h3>${c.name}</h3><small>${c.members}</small><p>${c.desc}</p><button class="btn ${state.joined.includes(c.id)?"btn-outline":"btn-primary"} full" data-action="join" data-id="${c.id}">${state.joined.includes(c.id)?"✓ Joined":"Join community →"}</button></div></article>`).join("")}</div>`;
}
function eventsPage(){
 return `<div class="events-hero card"><div><span class="eyebrow light">MEET BEYOND THE SCREEN</span><h2>Make room for<br>the right conversations.</h2><p>Discover founder meetups, investor sessions, workshops and ecosystem gatherings.</p></div><button class="btn btn-light" data-action="host-event">＋ Host an event</button></div><div class="section-heading"><div><h2>Coming up</h2><p>Curated events from across the community.</p></div><div class="filter-pills"><button class="active">All events</button><button>Online</button><button>In-person</button></div></div><div class="event-list">${events.map(e=>`<article class="event-row card"><div class="event-date"><b>${e.day}</b><span>${e.month}</span></div><div class="event-info"><span class="eyebrow">${e.tag}</span><h3>${esc(e.title)}</h3><p>${esc(e.type)} · ${esc(e.time)}</p><small>Hosted by ${esc(e.host)} · ${e.attendees}</small></div><div class="event-cta"><span class="type-pill">${state.rsvps.includes(e.id)?"You're going":"Registration open"}</span><button class="btn ${state.rsvps.includes(e.id)?"btn-outline":"btn-primary"}" data-action="rsvp" data-id="${e.id}">${state.rsvps.includes(e.id)?"✓ Going":"Reserve a spot"}</button></div></article>`).join("")}</div><div class="privacy-note card"><span>▦</span><div><b>Event networking respects your visibility.</b><p>Check-in can be used to remember where you met, but attendee lists and post-event connections depend on each participant's preferences and explicit action.</p></div></div>`;
}
function opportunitiesPage(){
 return `<div class="opportunity-hero"><span class="eyebrow">MAKE YOUR NEXT MOVE</span><h2>Opportunity meets preparation.</h2><p>Find roles, capital, programs and collaborators for your next chapter.</p><button class="btn btn-primary" data-action="post-opportunity">＋ Post an opportunity</button></div><div class="filter-row"><div class="filter-pills"><button class="active">All</button><button>Jobs</button><button>Funding</button><button>Programs</button><button>Collaboration</button></div><span class="muted-label">Curated for your ecosystem</span></div><div class="opportunity-list">${opportunities.map(o=>`<article class="opportunity-card card"><div class="opportunity-symbol">${o.kind==="Hiring"?"↗":o.kind==="Funding"?"₹":o.kind==="Program"?"✦":"◎"}</div><div class="opportunity-info"><span class="eyebrow">${o.kind} · ${o.posted}</span><h3>${esc(o.title)}</h3><b>${esc(o.org)}</b><p>${esc(o.desc)}</p><div class="tag-row">${o.tags.map(t=>'<span>'+esc(t)+'</span>').join("")}<span>⌖ ${esc(o.location)}</span></div></div><div class="opportunity-cta"><button class="bookmark" data-action="save" data-id="${o.id}">${state.saved.includes(o.id)?"♧":"♧"}</button><button class="btn btn-primary" data-action="apply" data-id="${o.id}">${state.applied.includes(o.id)?"Applied ✓":"View & apply →"}</button></div></article>`).join("")}</div>`;
}
function messagesPage(){
 const chat=state.messages.find(m=>m.id===activeChat)||state.messages[0];
 return `<div class="messages-layout card"><aside class="chat-list"><div class="chat-list-head"><h2>Inbox</h2><button class="icon-btn" data-action="new-message">＋</button></div><div class="chat-search"><span>⌕</span><input placeholder="Search messages..."></div><div class="inbox-tabs"><button class="active">Primary</button><button>General</button><button>Requests</button></div>${state.messages.map(m=>`<button class="chat-preview ${m.id===chat.id?"active":""}" data-action="open-chat" data-id="${m.id}">${avatar(m.name,"avatar avatar-small")}<span><b>${esc(m.name)}</b><small>${esc(m.preview)}</small></span><time>${m.time}</time>${m.unread?'<i class="unread-dot"></i>':""}</button>`).join("")}</aside><section class="chat-window"><div class="chat-head">${avatar(chat.name,"avatar avatar-small")}<div><b>${esc(chat.name)}</b><small>Connected · Professional conversation</small></div><button class="more-button">•••</button></div><div class="chat-context"><span>◎</span><span>This conversation is in your <b>Professional</b> inbox.</span></div><div class="chat-messages">${chat.messages.map(m=>`<div class="message-bubble ${m.from==="me"?"mine":""}">${esc(m.text)}</div>`).join("")}</div><form id="message-form" class="message-compose"><button type="button" class="icon-btn">＋</button><input name="message" placeholder="Write a message..." required maxlength="500"><button class="send-btn" type="submit">↑</button></form></section></div><p class="muted-footnote">Demo inbox: messages are stored only in this browser. Production messaging needs authenticated, real-time delivery.</p>`;
}
function livePage(){return `<div class="live-hero card"><div class="live-emblem">◉</div><span class="eyebrow light">LIVE AT TFN</span><h2>Bring the ecosystem<br>into the room.</h2><p>Conversations, founder stories and community sessions. Join a live room or explore upcoming broadcasts.</p><button class="btn btn-light" data-action="notify-live">Notify me about live sessions</button></div><div class="section-heading"><div><h2>Featured conversations</h2><p>Selected conversations from the TFN community.</p></div></div><div class="live-grid"><article class="live-card card"><div class="live-thumb thumb-one"><span>TFN TALKS</span><b>From zero to your first 100 customers</b></div><div class="live-card-body"><span class="type-pill">Replay · 32 min</span><h3>The early customer playbook</h3><small>With founders building in India</small></div></article><article class="live-card card"><div class="live-thumb thumb-two"><span>CAPITAL NOTES</span><b>What investors look for before the pitch</b></div><div class="live-card-body"><span class="type-pill">Upcoming · Jan 08</span><h3>Inside the investor mind</h3><small>Live discussion with early-stage investors</small></div></article></div>`;}
function askPage(){return `<div class="ask-hero card"><span class="ask-star">✧</span><span class="eyebrow light">YOUR ECOSYSTEM COPILOT</span><h2>Ask better questions.<br>Make your next move.</h2><p>Get help finding the right people, opportunities, communities and resources across TFN.</p></div><div class="ask-prompts"><button data-action="ask-prompt" data-prompt="How do I prepare for my first investor meeting?">How do I prepare for my first investor meeting? ↗</button><button data-action="ask-prompt" data-prompt="Find communities relevant to a first-time founder.">Find communities for a first-time founder ↗</button><button data-action="ask-prompt" data-prompt="What should I include in my startup profile?">Improve my startup profile ↗</button></div><div class="ask-chat card"><div id="ask-output" class="ask-output"><div class="ask-message assistant"><span class="ask-mini">✧</span><div><b>Hey, welcome to Ask TFN.</b><p>I can help you navigate the ecosystem, prepare for conversations and make sense of your next steps. What are you working through?</p></div></div></div><form id="ask-form" class="ask-compose"><input name="question" placeholder="Ask TFN anything..." required><button class="btn btn-primary">Ask ↗</button></form><small class="muted-footnote">Prototype assistant: answers are illustrative and do not query private member data or a live AI model.</small></div>`;}
function profilePage(){return `<div class="profile-cover card"><div class="cover-shape"></div><div class="profile-main">${avatar(state.profile.name,"avatar avatar-xl")}<div><span class="type-pill">TFN ${esc(state.profile.role)} profile</span><h2>${esc(state.profile.name)}</h2><p>${esc(state.profile.headline)}</p><small>⌖ ${esc(state.profile.location)} · Member of The Founder Nation</small></div><button class="btn btn-outline" data-action="edit-profile">Edit profile</button></div></div><div class="profile-columns"><div><section class="card profile-section"><h3>About</h3><p>${esc(state.profile.about)}</p></section><section class="card profile-section"><h3>Experience & education</h3><div class="timeline-item"><b>Your current role</b><small>Add your startup, organization or professional experience.</small></div><button class="text-button" data-action="edit-profile">＋ Add experience</button></section></div><div><section class="card profile-section"><h3>Profile strength</h3><div class="profile-score"><b>62%</b><span>Good start</span></div><div class="progress"><i style="width:62%"></i></div><p class="muted-label">Add a profile photo, experience and interests to improve recommendations.</p></section><section class="card profile-section"><h3>Your TFN identity</h3><p>One account. Multiple roles and organization affiliations.</p><button class="text-button" data-action="role-request">＋ Request another role</button></section></div></div>`;}
function pageContent(){
 switch(page){
 case "home": return [feedPage(),"Home","A space for the people building what comes next."];
 case "social": return [feedPage(),"Social","Ideas, questions and milestones from your network."];
 case "discover": return [discoverPage(),"Discover","Find the people, startups and communities shaping the ecosystem."];
 case "connect": return [connectPage(),"Connect","Turn introductions into relationships that last."];
 case "match": return [matchPage(),"Match","A more intentional way to meet people."];
 case "launchpad": return [launchpadPage(),"Launchpad","Discover products and startups built by the community."];
 case "communities": return [communitiesPage(),"Communities","Find your people and grow together."];
 case "events": return [eventsPage(),"Events","Show up, participate and meet your next collaborator."];
 case "opportunities": return [opportunitiesPage(),"Opportunities","The next role, cheque, program or collaboration could be here."];
 case "messages": return [messagesPage(),"Messages","Conversations that move good ideas forward."];
 case "live": return [livePage(),"Live","Be part of the conversation."];
 case "ask": return [askPage(),"Ask TFN","Your guide to the people and possibilities in this ecosystem."];
 case "profile": return [profilePage(),"Profile","Your story, your experience, your TFN identity."];
 default: return [feedPage(),"Home","A space for the people building what comes next."];
 }
}
function render(){const [content,title,sub]=pageContent();document.querySelector("#app").innerHTML=shell(content,title,sub);}

document.addEventListener("click", e=>{
 const nav=e.target.closest("[data-nav]"); if(nav){setPage(nav.dataset.nav);return;}
 const el=e.target.closest("[data-action]"); if(!el)return;
 const {action,id}=el.dataset;
 if(action==="like"){const p=state.posts.find(x=>x.id==id);if(p){p.liked=!p.liked;p.likes+=p.liked?1:-1;persist();render();}}
 if(action==="save-post"){const p=state.posts.find(x=>x.id==id);if(p){p.saved=!p.saved;persist();render();}}
 if(action==="comment"){const box=document.querySelector("#comment-"+id);if(box)box.hidden=!box.hidden;}
 if(action==="send-comment"){const box=document.querySelector("#comment-"+id);const input=box?.querySelector("input");if(input?.value.trim()){const p=state.posts.find(x=>x.id==id);p.comments++;persist();toast("Comment added to this demo post.");render();}}
 if(action==="share"){navigator.clipboard?.writeText(location.origin+"#post-"+id).then(()=>toast("Post link copied." )).catch(()=>toast("Share link: "+location.href));}
 if(action==="connect"){if(state.connections.includes(id)){state.connections=state.connections.filter(x=>x!==id);toast("Connection removed.");}else{state.connections.push(id);toast("Connection request saved in this demo.");}persist();render();}
 if(action==="join"){if(state.joined.includes(id))state.joined=state.joined.filter(x=>x!==id);else state.joined.push(id);persist();render();}
 if(action==="rsvp"){if(state.rsvps.includes(id))state.rsvps=state.rsvps.filter(x=>x!==id);else state.rsvps.push(id);persist();render();toast(state.rsvps.includes(id)?"You're on the attendee list (demo).":"RSVP cancelled.");}
 if(action==="apply"){if(!state.applied.includes(id))state.applied.push(id);persist();render();toast("Application saved locally. Connect a real application workflow before launch.");}
 if(action==="save"){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();render();toast("Saved to your collection.");}
 if(action==="match-tab"){matchTab=el.dataset.tab;render();}
 if(action==="match-like"){state.applied.push("match-"+id);persist();toast("Interest recorded privately in this demo. No one is notified.");}
 if(action==="match-pass"){state.applied.push("passed-"+id);toast("Profile skipped.");}
 if(action==="open-chat"){activeChat=id;render();}
 if(action==="create-post"){document.querySelector('input[name="post"]')?.focus();document.querySelector(".composer")?.scrollIntoView({behavior:"smooth",block:"center"});}
 if(action==="composer-tag"){toast("Topic tagging can be enabled with the publishing service.");}
 if(action==="topic"){searchQuery=el.dataset.topic;setPage("discover");}
 if(action==="notifications"){toast("You're all caught up.");}
 if(action==="new-message"){toast("Messaging requests will be available after account services are connected.");}
 if(action==="submit-startup"||action==="host-event"||action==="post-opportunity"){toast("This submission flow will connect to the TFN admin review queue.");}
 if(action==="startup-detail"){toast(el.dataset.id+" · Startup detail view is part of the next data-backed iteration.");}
 if(action==="notify-live"){toast("Preference saved for this browser.");}
 if(action==="edit-profile"){const name=prompt("Your name",state.profile.name);if(name===null)return;const headline=prompt("Your headline",state.profile.headline);if(headline===null)return;state.profile.name=name.trim()||state.profile.name;state.profile.headline=headline.trim()||state.profile.headline;persist();render();}
 if(action==="role-request"){toast("Role requests require verification and TFN admin approval.");}
 if(action==="ask-prompt"){const input=document.querySelector('#ask-form input[name="question"]');if(input){input.value=el.dataset.prompt;input.focus();}}
});

document.addEventListener("submit",e=>{
 if(e.target.id==="global-search"){e.preventDefault();searchQuery=e.target.q.value.trim();setPage("discover");}
 if(e.target.id==="post-form"){e.preventDefault();const value=e.target.post.value.trim();if(!value)return;state.posts.unshift({id:Date.now(),name:state.profile.name,role:state.profile.headline,initials:initials(state.profile.name),time:"Just now",text:value,tags:["Community"],likes:0,comments:0,liked:false,saved:false});persist();render();toast("Your post is now on the demo feed.");}
 if(e.target.id==="message-form"){e.preventDefault();const input=e.target.message;const value=input.value.trim();if(!value)return;const chat=state.messages.find(m=>m.id===activeChat);chat.messages.push({from:"me",text:value});chat.preview=value;chat.time="Now";persist();render();}
 if(e.target.id==="ask-form"){e.preventDefault();const input=e.target.question;const q=input.value.trim();if(!q)return;const output=document.querySelector("#ask-output");output.insertAdjacentHTML("beforeend",`<div class="ask-message mine"><div><p>${esc(q)}</p></div></div><div class="ask-message assistant"><span class="ask-mini">✧</span><div><b>A useful place to start</b><p>Break this into one concrete next step. Update your profile with the context behind your goal, explore relevant people in Discover, and use Connect to start a thoughtful conversation. For funding or hiring, check Opportunities. This prototype is not connected to private member records or live AI responses.</p></div></div>`);input.value="";output.scrollTop=output.scrollHeight;}
});

document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();document.querySelector('.global-search input')?.focus();}});
render();
