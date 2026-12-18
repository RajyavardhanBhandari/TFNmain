/* TFN Main authentication and account bootstrap.
 * Identity is connected separately; other modules remain labelled preview until API wiring is complete.
 * Only a Supabase publishable key belongs in this browser runtime.
 */
(function () {
  "use strict";
  const config = window.TFN_CONFIG || {};
  const configured = Boolean(config.supabaseUrl && config.supabasePublishableKey);
  const roleLabels = {
    startup_enthusiast:"Startup Enthusiast", founder:"Founder", investor_vc:"Investor / VC",
    incubator_accelerator:"Incubator", e_cell:"E-Cell", organization:"Organization",
    professional_service_provider:"Professional / Service Provider", tfn_admin:"TFN Admin", moderator:"TFN Admin"
  };
  let client=null, currentUser=null, accountRoles=["Startup Enthusiast"], busy=false;

  function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function status(message,mode){
    const badge=document.querySelector(".demo-pill");
    if(!badge)return;
    badge.textContent=message;badge.dataset.tfnStatus=mode||"preview";badge.setAttribute("aria-live","polite");
  }
  function root(){
    let element=document.getElementById("tfn-auth-root");
    if(!element){element=document.createElement("div");element.id="tfn-auth-root";document.body.appendChild(element);}
    return element;
  }
  function openAuth(){
    if(!configured){status("BACKEND NOT CONFIGURED · PREVIEW ONLY","warning");return;}
    const mount=root();
    if(currentUser){
      mount.innerHTML='<div class="tfn-auth-backdrop" data-tfn-dismiss><section class="tfn-auth-card" role="dialog" aria-modal="true"><button class="tfn-auth-close" type="button" data-tfn-dismiss aria-label="Close">×</button><img class="auth-brand" src="./assets/tfn-logo.webp" alt="The Founder Nation"><span class="eyebrow">YOUR TFN ACCOUNT</span><h2>You’re signed in.</h2><p class="tfn-auth-copy">'+esc(currentUser.email||"Authenticated member")+'</p><p class="tfn-auth-copy">Identity and approved roles are connected. Social, events, messages and other content surfaces remain in preview until their APIs are enabled.</p><div class="tfn-auth-actions"><button type="button" class="btn btn-outline" data-tfn-dismiss>Close</button><button type="button" class="btn btn-primary" data-tfn-signout>Sign out</button></div></section></div>';
      return;
    }
    mount.innerHTML='<div class="tfn-auth-backdrop" data-tfn-dismiss><section class="tfn-auth-card" role="dialog" aria-modal="true" aria-labelledby="tfn-auth-title"><button class="tfn-auth-close" type="button" data-tfn-dismiss aria-label="Close">×</button><img class="auth-brand" src="./assets/tfn-logo.webp" alt="The Founder Nation"><span class="eyebrow">THE FOUNDER NATION</span><h2 id="tfn-auth-title">Get into your TFN account.</h2><p class="tfn-auth-copy">Enter your email. We’ll send a secure sign-in link. New members receive the open Startup Enthusiast role by default.</p><form id="tfn-auth-form"><label class="field-label">Email address<input type="email" name="email" required autocomplete="email" placeholder="you@company.com"></label><p class="tfn-auth-feedback" id="tfn-auth-feedback" aria-live="polite"></p><button class="btn btn-primary full" type="submit" '+(busy?"disabled":"")+'>Send secure sign-in link →</button></form><p class="tfn-auth-footnote">Restricted workspaces remain locked until TFN approves a role application. Other modules are still preview-only.</p></section></div>';
    mount.querySelector("input")?.focus();
  }
  async function loadAccount(user){
    if(!client||!user)return;
    const results=await Promise.all([
      client.from("profiles").select("display_name,headline,about,location,company,website").eq("user_id",user.id).maybeSingle(),
      client.from("role_assignments").select("role_key").eq("user_id",user.id).eq("status","active")
    ]);
    const profileResult=results[0],rolesResult=results[1];
    if(profileResult.error)throw profileResult.error;
    if(rolesResult.error)throw rolesResult.error;
    const keys=[...new Set((rolesResult.data||[]).map(row=>row.role_key))];
    accountRoles=[...new Set(keys.map(key=>roleLabels[key]).filter(Boolean))];
    if(!accountRoles.length)accountRoles=["Startup Enthusiast"];
    window.TFN_APP?.applyAccount?.({
      name:profileResult.data?.display_name||user.email?.split("@")[0]||"TFN member",
      headline:profileResult.data?.headline||"",about:profileResult.data?.about||"",
      location:profileResult.data?.location||"",company:profileResult.data?.company||"",
      website:profileResult.data?.website||""
    },accountRoles);
    status("SIGNED IN · CONTENT PREVIEW","connected");
  }
  async function signIn(email){
    if(!client||busy)return;
    busy=true;
    const feedback=document.getElementById("tfn-auth-feedback");
    const button=document.querySelector("#tfn-auth-form button[type=submit]");
    if(feedback)feedback.textContent="Sending your secure sign-in link…";
    if(button)button.disabled=true;
    try {
      const {error}=await client.auth.signInWithOtp({
        email,options:{shouldCreateUser:true,emailRedirectTo:window.location.origin+window.location.pathname}
      });
      if(error){if(feedback)feedback.textContent=error.message;if(button)button.disabled=false;return;}
      if(feedback)feedback.textContent="Check your inbox. The sign-in link will return you to TFN Main.";
    } catch(error) {
      if(feedback)feedback.textContent="Could not reach the sign-in service. Check your connection and try again.";
      if(button)button.disabled=false;
      console.error("TFN sign-in request:",error);
    } finally { busy=false; }
  }
  function allowedRoles(){
    return configured?(currentUser?accountRoles:["Startup Enthusiast"]):[
      "Startup Enthusiast","Founder","Investor / VC","Incubator","E-Cell","Organization","Professional / Service Provider","TFN Admin"
    ];
  }
  function canUseRole(role){return !configured||allowedRoles().includes(role);}

  async function init(){
    if(!configured){status("PREVIEW · LOCAL DATA","preview");return;}
    if(!window.supabase?.createClient){status("AUTH SDK UNAVAILABLE · PREVIEW","warning");return;}
    client=window.supabase.createClient(config.supabaseUrl,config.supabasePublishableKey,{
      auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}
    });
    const {data,error}=await client.auth.getSession();
    if(error){status("AUTH ERROR · PREVIEW","warning");console.error("TFN auth session:",error.message);}
    else if(data.session?.user){currentUser=data.session.user;await loadAccount(currentUser);}
    else {
      accountRoles=["Startup Enthusiast"];
      window.TFN_APP?.applyAccount?.({name:"TFN member",headline:"",about:"",location:"",company:"",website:""},accountRoles);
      status("SIGN IN · CONTENT PREVIEW","preview");
    }
    client.auth.onAuthStateChange((event,session)=>{
      currentUser=session?.user||null;
      if(currentUser){
        Promise.resolve().then(()=>loadAccount(currentUser)).catch(error=>{
          status("ACCOUNT SYNC FAILED · PREVIEW","warning");console.error("TFN account sync:",error.message);
        });
      } else {
        accountRoles=["Startup Enthusiast"];
        window.TFN_APP?.applyAccount?.({name:"TFN member",headline:"",about:"",location:"",company:"",website:""},accountRoles);
        status("SIGNED OUT · CONTENT PREVIEW","preview");
      }
    });
  }

  document.addEventListener("click",event=>{
    const badge=event.target.closest(".demo-pill");
    if(badge&&configured){event.preventDefault();event.stopImmediatePropagation();openAuth();return;}
    if(event.target.closest("[data-action=role-switch]")&&configured){
      event.preventDefault();event.stopImmediatePropagation();
      const options=allowedRoles(),mount=root();
      mount.innerHTML='<div class="tfn-auth-backdrop" data-tfn-dismiss><section class="tfn-auth-card" role="dialog" aria-modal="true"><button class="tfn-auth-close" type="button" data-tfn-dismiss aria-label="Close">×</button><span class="eyebrow">YOUR APPROVED WORKSPACES</span><h2>Switch workspace</h2><p class="tfn-auth-copy">Only TFN-approved role assignments are shown. Selecting a workspace never grants access.</p><div class="tfn-role-list">'+options.map(role=>'<button type="button" class="tfn-role-option" data-tfn-role="'+esc(role)+'">'+esc(role)+'<span>Open →</span></button>').join("")+'</div></section></div>';
      return;
    }
    const dismiss=event.target.closest("[data-tfn-dismiss]");
    if(dismiss && (dismiss.matches("button") || event.target===dismiss)){root().innerHTML="";return;}
    const signOut=event.target.closest("[data-tfn-signout]");
    if(signOut&&client){event.preventDefault();client.auth.signOut().then(({error})=>{if(error)console.error("TFN sign out:",error.message);root().innerHTML="";});return;}
    const roleButton=event.target.closest("[data-tfn-role]");
    if(roleButton&&window.TFN_APP?.setRole){
      event.preventDefault();const role=roleButton.dataset.tfnRole;
      if(canUseRole(role))window.TFN_APP.setRole(role);
      root().innerHTML="";
    }
  },true);

  document.addEventListener("submit",event=>{
    if(event.target?.id==="tfn-auth-form"){
      event.preventDefault();
      const email=String(new FormData(event.target).get("email")||"").trim();
      if(email)signIn(email);
    }
  },true);

  async function saveProfile(profile){
    if(!client||!currentUser)throw new Error("Sign in before saving your profile.");
    const payload={
      display_name:String(profile.name||"").trim(),headline:String(profile.headline||""),
      location:String(profile.location||""),about:String(profile.about||""),
      website:String(profile.website||""),updated_at:new Date().toISOString(),...(profile.company!==undefined?{company:String(profile.company||"")}: {})
    };
    const {data,error}=await client.from("profiles").update(payload).eq("user_id",currentUser.id).select("display_name,headline,about,location,company,website").single();
    if(error)throw error;
    return data;
  }

  window.TFNBackend=Object.freeze({
    isConfigured:()=>configured,isAuthenticated:()=>Boolean(currentUser),getClient:()=>client,
    getAllowedRoles:allowedRoles,canUseRole,openAuthDialog:openAuth,saveProfile
  });
  init().catch(error=>{status("BACKEND INIT FAILED · PREVIEW","warning");console.error("TFN backend initialization:",error.message);});
})();
