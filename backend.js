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
      mount.innerHTML='<div class="tfn-auth-backdrop" data-tfn-dismiss><section class="tfn-auth-card" role="dialog" aria-modal="true"><button class="tfn-auth-close" type="button" data-tfn-dismiss aria-label="Close">×</button><img class="auth-brand" src="./assets/tfn-logo.webp" alt="The Founder Nation"><span class="eyebrow">YOUR TFN ACCOUNT</span><h2>You’re signed in.</h2><p class="tfn-auth-copy">'+esc(currentUser.email||"Authenticated member")+'</p><p class="tfn-auth-copy">Your profile, feed, follows, network, communities, events and opportunities sync with TFN Main. Other features remain clearly marked as preview until their APIs are connected.</p><div class="tfn-auth-actions"><button type="button" class="btn btn-outline" data-tfn-dismiss>Close</button><button type="button" class="btn btn-primary" data-tfn-signout>Sign out</button></div></section></div>';
      return;
    }
    mount.innerHTML='<div class="tfn-auth-backdrop" data-tfn-dismiss><section class="tfn-auth-card" role="dialog" aria-modal="true" aria-labelledby="tfn-auth-title"><button class="tfn-auth-close" type="button" data-tfn-dismiss aria-label="Close">×</button><img class="auth-brand" src="./assets/tfn-logo.webp" alt="The Founder Nation"><span class="eyebrow">THE FOUNDER NATION</span><h2 id="tfn-auth-title">Get into your TFN account.</h2><p class="tfn-auth-copy">Enter your email. We’ll send a secure sign-in link. New members receive the open Startup Enthusiast role by default.</p><form id="tfn-auth-form"><label class="field-label">Email address<input type="email" name="email" required autocomplete="email" placeholder="you@company.com"></label><p class="tfn-auth-feedback" id="tfn-auth-feedback" aria-live="polite"></p><button class="btn btn-primary full" type="submit" '+(busy?"disabled":"")+'>Send secure sign-in link →</button></form><p class="tfn-auth-footnote">Restricted workspaces remain locked until TFN approves a role application. Other modules are still preview-only.</p></section></div>';
    mount.querySelector("input")?.focus();
  }

  function relativeTime(value){
    if(!value)return "Recently";
    const minutes=Math.max(0,Math.floor((Date.now()-new Date(value).getTime())/60000));
    if(minutes<1)return "Just now";
    if(minutes<60)return minutes+"m ago";
    const hours=Math.floor(minutes/60);
    if(hours<24)return hours+"h ago";
    const days=Math.floor(hours/24);
    return days<7?days+"d ago":new Date(value).toLocaleDateString("en-IN",{day:"numeric",month:"short"});
  }
  function dateParts(value){
    const date=new Date(value);
    return {
      day:new Intl.DateTimeFormat("en-IN",{day:"2-digit",timeZone:"Asia/Kolkata"}).format(date),
      month:new Intl.DateTimeFormat("en-IN",{month:"short",timeZone:"Asia/Kolkata"}).format(date).toUpperCase(),
      time:new Intl.DateTimeFormat("en-IN",{hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Asia/Kolkata"}).format(date)+" IST"
    };
  }
  async function rows(query){
    const result=await query;
    if(result.error)throw result.error;
    return result.data||[];
  }
  async function loadLiveWorkspace(user=currentUser){
    if(!client||!user)throw new Error("Sign in to load TFN Main.");
    const [
      profiles,posts,communities,eventsList,opportunitiesList,followRows,connectionRows,
      requestRows,communityMemberships,eventRegistrations,eventWaitlist,applications,participantRows,
      roleApplicationRows,notificationRows,blockedRows,reportRows,notificationPreferenceRows,startupListingRows
    ]=await Promise.all([
      rows(client.rpc("discoverable_profiles")),
      rows(client.from("posts").select("id,author_id,body,visibility,status,created_at,media_asset_id").eq("status","published").order("created_at",{ascending:false}).limit(60)),
      rows(client.from("communities").select("id,name,description,topic,visibility,status,created_at").eq("status","published").order("created_at",{ascending:false}).limit(100)),
      rows(client.from("events").select("id,title,description,format,location,starts_at,ends_at,capacity,status,visibility,created_by,attendee_visibility").eq("status","published").order("starts_at",{ascending:true}).limit(100)),
      rows(client.from("opportunities").select("id,kind,title,description,location,visibility,required_role_key,status,closes_at,created_by,created_at").eq("status","published").order("created_at",{ascending:false}).limit(100)),
      rows(client.from("follows").select("followed_id").eq("follower_id",user.id)),
      rows(client.from("connections").select("user_a,user_b").or("user_a.eq."+user.id+",user_b.eq."+user.id)),
      rows(client.from("connection_requests").select("id,sender_id,recipient_id,note,status,created_at").or("sender_id.eq."+user.id+",recipient_id.eq."+user.id)),
      rows(client.from("community_memberships").select("community_id,status").eq("user_id",user.id)),
      rows(client.from("event_registrations").select("event_id,status").eq("user_id",user.id)),
      rows(client.from("event_waitlist_entries").select("event_id").eq("user_id",user.id)),
      rows(client.from("opportunity_applications").select("id,opportunity_id,status,note,link,created_at").eq("applicant_id",user.id)),
      rows(client.from("conversation_participants").select("conversation_id,user_id").eq("user_id",user.id)),
      accountRoles.includes("TFN Admin")
        ?rows(client.from("role_applications").select("id,applicant_id,role_key,reason,status,created_at").order("created_at",{ascending:false}).limit(100))
        :Promise.resolve([]),
      rows(client.from("notifications").select("id,kind,title,body,target_path,read_at,created_at").order("created_at",{ascending:false}).limit(50)),
      rows(client.from("blocks").select("blocked_id").eq("blocker_id",user.id)),
      accountRoles.includes("TFN Admin")
        ?rows(client.from("reports").select("id,target_type,target_id,reason,details,status,created_at").in("status",["open","reviewing"]).order("created_at",{ascending:false}).limit(100))
        :Promise.resolve([]),
      rows(client.from("notification_preferences").select("connection_updates,event_updates,opportunity_updates,community_updates,email_digest").eq("user_id",user.id)),
      rows(client.from("startup_listings").select("id,created_by,listing_type,name,description,category,stage,location,website,status,created_at").in("status",["published","pending_review"]).order("created_at",{ascending:false}).limit(100))
    ]);
    const postIds=posts.map(post=>post.id);
    const conversationIds=participantRows.map(row=>row.conversation_id);
    const mediaAssetIds=[...new Set(posts.map(post=>post.media_asset_id).filter(Boolean))];
    const [comments,reactions,allParticipants,conversations,mediaAssets]=await Promise.all([
      postIds.length?rows(client.from("post_comments").select("id,post_id,author_id,body,created_at").in("post_id",postIds).order("created_at",{ascending:true})):[],
      postIds.length?rows(client.from("post_reactions").select("post_id,user_id").in("post_id",postIds)):[],
      conversationIds.length?rows(client.from("conversation_participants").select("conversation_id,user_id").in("conversation_id",conversationIds)):[],
      conversationIds.length?rows(client.from("conversations").select("id,context,created_by,updated_at").in("id",conversationIds).order("updated_at",{ascending:false})):[],
      mediaAssetIds.length?rows(client.from("media_assets").select("id,storage_path,media_type").in("id",mediaAssetIds)):[]
    ]);
    const messages=conversationIds.length
      ?await rows(client.from("messages").select("id,conversation_id,sender_id,body,created_at").in("conversation_id",conversationIds).order("created_at",{ascending:true}))
      :[];
    const profileMap=new Map(profiles.map(profile=>[profile.user_id,profile]));
    let verifiedOrganizations=[];
    try{
      verifiedOrganizations=await rows(client.from("organizations").select("id,name,organization_type").eq("verification_status","verified").eq("visibility","public").order("name").limit(200));
    }catch(organizationError){
      console.warn("Verified organization list unavailable:",organizationError.message);
    }
    const {data:datingProfile,error:datingProfileError}=await client
      .from("dating_profiles")
      .select("display_name,bio,location,interests,discoverable")
      .eq("user_id",user.id)
      .maybeSingle();
    if(datingProfileError)throw datingProfileError;
    let datingCandidates=[],datingMatchRows=[];
    if(datingProfile?.discoverable){
      [datingCandidates,datingMatchRows]=await Promise.all([
        rows(client.from("dating_profiles").select("user_id,display_name,bio,location,interests").eq("discoverable",true).neq("user_id",user.id).limit(100)),
        rows(client.from("matches").select("id,user_a,user_b,created_at").or("user_a.eq."+user.id+",user_b.eq."+user.id))
      ]);
    }
    function personName(id){return profileMap.get(id)?.display_name||"TFN member";}
    const peopleData=profiles.filter(profile=>profile.user_id!==user.id).map(profile=>({
      id:profile.user_id,name:profile.display_name||"TFN member",
      role:profile.headline||"TFN member",kind:profile.is_restricted?"Member":"Startup Enthusiast",isRestrictedRole:Boolean(profile.is_restricted),verified:false,
      place:profile.location||"",bio:profile.about||"",tags:[],mutual:0,
      initials:(profile.display_name||"TFN").split(/\s+/).slice(0,2).map(part=>part[0]||"").join("").toUpperCase()
    }));
    const signedMedia=new Map();
    await Promise.all(mediaAssets.map(async asset=>{
      const {data,error}=await client.storage.from("tfn-reels").createSignedUrl(asset.storage_path,3600);
      if(!error&&data?.signedUrl)signedMedia.set(asset.id,{url:data.signedUrl,type:asset.media_type});
      else if(error)console.warn("TFN clip preview unavailable:",error.message);
    }));
    const commentMap=new Map();
    for(const comment of comments){
      const list=commentMap.get(comment.post_id)||[];
      list.push({id:comment.id,name:personName(comment.author_id),text:comment.body,time:relativeTime(comment.created_at)});
      commentMap.set(comment.post_id,list);
    }
    const reactionCount=new Map(),ownReactions=new Set();
    for(const reaction of reactions){
      reactionCount.set(reaction.post_id,(reactionCount.get(reaction.post_id)||0)+1);
      if(reaction.user_id===user.id)ownReactions.add(reaction.post_id);
    }
    const postData=posts.map(post=>({
      id:post.id,authorId:post.author_id,createdAt:post.created_at,name:personName(post.author_id),role:profileMap.get(post.author_id)?.headline||"TFN member",
      time:relativeTime(post.created_at),text:post.body,tags:[],likes:reactionCount.get(post.id)||0,
      comments:(commentMap.get(post.id)||[]).length,liked:ownReactions.has(post.id),saved:false,
      visibility:post.visibility,mediaUrl:signedMedia.get(post.media_asset_id)?.url||"",mediaType:signedMedia.get(post.media_asset_id)?.type||""
    }));
    const communityData=communities.map(community=>({
      id:community.id,name:community.name,desc:community.description,topic:community.topic||"Community",
      members:"TFN community",art:(community.name||"TFN").split(/\s+/).slice(0,2).map(part=>part[0]||"").join("").toUpperCase(),
      tone:"peach",status:community.status
    }));
    const eventData=eventsList.map(event=>{
      const parts=dateParts(event.starts_at);
      const format=event.format==="in_person"?"In person":event.format==="hybrid"?"Hybrid":"Online";
      return {
        id:event.id,day:parts.day,month:parts.month,title:event.title,type:format,
        location:event.location||"To be announced",host:personName(event.created_by),
        time:parts.time,attendees:null,capacity:event.capacity,tag:"TFN event",
        price:"See event details",description:event.description||"",status:event.status,
        createdBy:event.created_by,startsAt:event.starts_at,attendeeVisibility:event.attendee_visibility
      };
    });
    const opportunityData=opportunitiesList.map(item=>({
      id:item.id,kind:item.kind==="hiring"?"Hiring":item.kind==="funding"?"Funding":item.kind==="program"?"Program":item.kind==="collaboration"?"Collaboration":item.kind==="service"?"Service":"Other",
      title:item.title,org:profileMap.get(item.created_by)?.company||personName(item.created_by),location:item.location||"India",
      desc:item.description||"",tags:[],posted:relativeTime(item.created_at),status:item.status,createdBy:item.created_by
    }));
    const conversationData=conversations.map(conversation=>{
      const peers=allParticipants.filter(participant=>participant.conversation_id===conversation.id&&participant.user_id!==user.id);
      const peerId=peers[0]?.user_id;
      const thread=messages.filter(message=>message.conversation_id===conversation.id);
      const last=thread[thread.length-1];
      return {
        id:conversation.id,name:personName(peerId),peerId,context:conversation.context,
        preview:last?.body||"Start a conversation",time:last?relativeTime(last.created_at):relativeTime(conversation.updated_at),
        initials:personName(peerId).split(/\s+/).slice(0,2).map(part=>part[0]||"").join("").toUpperCase(),
        messages:thread.map(message=>({id:message.id,from:message.sender_id===user.id?"me":"them",text:message.body}))
      };
    });
    const connectedIds=connectionRows.map(row=>row.user_a===user.id?row.user_b:row.user_a);
    return {
      people:peopleData,posts:postData,postComments:Object.fromEntries(commentMap),communities:communityData,
      events:eventData,opportunities:opportunityData,follows:followRows.map(row=>row.followed_id),connections:connectedIds,
      incomingRequests:requestRows.filter(row=>row.recipient_id===user.id&&row.status==="pending"),
      outgoingRequests:requestRows.filter(row=>row.sender_id===user.id&&row.status==="pending"),
      joined:communityMemberships.filter(row=>row.status==="active").map(row=>row.community_id),
      rsvps:eventRegistrations.filter(row=>row.status==="registered").map(row=>row.event_id),
      eventWaitlists:eventWaitlist.map(row=>row.event_id),applied:applications.map(row=>row.opportunity_id),
      conversations:conversationData,activeChat:conversationData[0]?.id||"",inboxTab:"all",saved:[],
      customEvents:[],customOpportunities:[],customCommunities:[],customStartups:[],
      applicationSubmissions:applications.map(row=>({id:row.id,opportunityId:row.opportunity_id,status:row.status,note:row.note,link:row.link})),
      verifiedOrganizations,roleRequests:roleApplicationRows.map(row=>({
        id:row.id,applicantId:row.applicant_id,name:personName(row.applicant_id),
        role:roleLabels[row.role_key]||row.role_key,reason:row.reason,
        status:row.status.charAt(0).toUpperCase()+row.status.slice(1),
        createdAt:relativeTime(row.created_at)
      })),
      notifications:notificationRows,
      notificationPreferences:notificationPreferenceRows[0]||{connection_updates:true,event_updates:true,opportunity_updates:true,community_updates:true,email_digest:false},
      blockedMemberIds:blockedRows.map(row=>row.blocked_id),
      datingProfile:datingProfile||null,
      datingCandidates:datingCandidates.map(profile=>({
        id:profile.user_id,name:profile.display_name||"TFN member",role:"TFN member",
        location:profile.location||"",bio:profile.bio||"",tags:Array.isArray(profile.interests)?profile.interests:[],
        initials:(profile.display_name||"TFN").split(/\\s+/).slice(0,2).map(part=>part[0]||"").join("").toUpperCase()
      })),
      datingMatches:datingMatchRows.map(row=>row.user_a===user.id?row.user_b:row.user_a),
      moderationReports:reportRows.map(row=>({
        id:row.id,targetType:row.target_type,targetId:row.target_id,reason:row.reason,details:row.details,
        status:row.status,createdAt:relativeTime(row.created_at)
      })),
      startupListings:startupListingRows.map(row=>({
        id:row.id,createdBy:row.created_by,listingType:row.listing_type,name:row.name,description:row.description,
        category:row.category,stage:row.stage,location:row.location,website:row.website,status:row.status,
        createdAt:relativeTime(row.created_at),founder:personName(row.created_by),mark:(row.name||"TFN")[0].toUpperCase(),tone:"apricot",tags:[]
      }))
    };
  }
  async function refreshWorkspace(){
    if(!client||!currentUser)throw new Error("Sign in to sync your TFN workspace.");
    const data=await loadLiveWorkspace(currentUser);
    window.TFN_APP?.applyLiveData?.(data);
    status("LIVE DATA · TFN MAIN","connected");
    return data;
  }
  async function createPost(body){
    if(!client||!currentUser)throw new Error("Sign in to publish to TFN.");
    const {data,error}=await client.from("posts").insert({author_id:currentUser.id,body:String(body||"").trim(),visibility:"members",status:"published"}).select("id").single();
    if(error)throw error;
    return data;
  }
  async function createClip(file,caption=""){
    if(!client||!currentUser)throw new Error("Sign in to share a clip.");
    if(!file||!["video/mp4","video/webm","video/quicktime"].includes(file.type))throw new Error("Choose an MP4, WebM or MOV video.");
    if(file.size>50*1024*1024)throw new Error("Clips must be 50 MB or smaller.");
    const extension={"video/mp4":"mp4","video/webm":"webm","video/quicktime":"mov"}[file.type];
    const storagePath=currentUser.id+"/"+crypto.randomUUID()+"."+extension;
    const {error:uploadError}=await client.storage.from("tfn-reels").upload(storagePath,file,{contentType:file.type,upsert:false});
    if(uploadError)throw uploadError;
    let mediaId=null;
    try{
      const {data:asset,error:assetError}=await client.from("media_assets").insert({owner_id:currentUser.id,storage_path:storagePath,media_type:"video",visibility:"public"}).select("id").single();
      if(assetError)throw assetError;
      mediaId=asset.id;
      const body=String(caption||"").trim()||"Shared a builder clip.";
      const {data:post,error:postError}=await client.from("posts").insert({author_id:currentUser.id,body,visibility:"members",status:"published",media_asset_id:mediaId}).select("id").single();
      if(postError)throw postError;
      return post;
    }catch(error){
      if(mediaId)await client.from("media_assets").delete().eq("id",mediaId);
      await client.storage.from("tfn-reels").remove([storagePath]);
      throw error;
    }
  }
  async function createComment(postId,body){
    if(!client||!currentUser)throw new Error("Sign in to comment.");
    const {data,error}=await client.from("post_comments").insert({post_id:postId,author_id:currentUser.id,body:String(body||"").trim()}).select("id").single();
    if(error)throw error;
    return data;
  }
  async function togglePostReaction(postId,liked){
    if(!client||!currentUser)throw new Error("Sign in to react.");
    const query=liked
      ?client.from("post_reactions").delete().eq("post_id",postId).eq("user_id",currentUser.id)
      :client.from("post_reactions").insert({post_id:postId,user_id:currentUser.id,reaction:"appreciate"});
    const {error}=await query;
    if(error)throw error;
  }
  async function toggleFollow(targetUserId,following){
    if(!client||!currentUser)throw new Error("Sign in to follow members.");
    const query=following
      ?client.from("follows").delete().eq("follower_id",currentUser.id).eq("followed_id",targetUserId)
      :client.from("follows").insert({follower_id:currentUser.id,followed_id:targetUserId});
    const {error}=await query;
    if(error)throw error;
  }
  async function createConnectionRequest(targetUserId,note=""){
    if(!client||!currentUser)throw new Error("Sign in to connect.");
    const {data,error}=await client.from("connection_requests").insert({sender_id:currentUser.id,recipient_id:targetUserId,note:String(note||"").trim(),status:"pending"}).select("id").single();
    if(error)throw error;
    return data;
  }
  async function respondConnectionRequest(requestId,decision){
    if(!client||!currentUser)throw new Error("Sign in to respond to connection requests.");
    const {error}=await client.rpc("respond_connection_request",{p_request_id:requestId,p_decision:decision});
    if(error)throw error;
  }
  async function toggleCommunityMembership(communityId,joined){
    if(!client||!currentUser)throw new Error("Sign in to join communities.");
    const query=joined
      ?client.from("community_memberships").delete().eq("community_id",communityId).eq("user_id",currentUser.id)
      :client.from("community_memberships").insert({community_id:communityId,user_id:currentUser.id,member_role:"member",status:"active"});
    const {error}=await query;
    if(error)throw error;
  }
  async function registerEvent(eventId){
    if(!client||!currentUser)throw new Error("Sign in to register for events.");
    const {data,error}=await client.rpc("register_event",{p_event_id:eventId});
    if(error)throw error;
    return data;
  }
  async function cancelEvent(eventId){
    if(!client||!currentUser)throw new Error("Sign in to change an event registration.");
    const {data,error}=await client.rpc("cancel_event_registration",{p_event_id:eventId});
    if(error)throw error;
    return data;
  }
  async function applyOpportunity(opportunityId,note,link){
    if(!client||!currentUser)throw new Error("Sign in to apply to opportunities.");
    const {data,error}=await client.from("opportunity_applications").insert({opportunity_id:opportunityId,applicant_id:currentUser.id,note:String(note||"").trim(),link:String(link||"").trim(),status:"submitted"}).select("id").single();
    if(error)throw error;
    return data;
  }
  async function startConversation(targetUserId,context){
    if(!client||!currentUser)throw new Error("Sign in to message members.");
    const {data,error}=await client.rpc("create_conversation",{p_target_user_id:targetUserId,p_context:context});
    if(error)throw error;
    return data;
  }
  async function sendMessage(conversationId,body){
    if(!client||!currentUser)throw new Error("Sign in to send messages.");
    const {data,error}=await client.from("messages").insert({conversation_id:conversationId,sender_id:currentUser.id,body:String(body||"").trim()}).select("id").single();
    if(error)throw error;
    return data;
  }

  async function createStartupListing(item){
    if(!client||!currentUser)throw new Error("Sign in before submitting to Launchpad.");
    const payload={
      created_by:currentUser.id,
      listing_type:item.kind==="Product"?"product":"startup",
      name:String(item.name||"").trim(),
      description:String(item.description||"").trim(),
      category:String(item.category||"").trim().slice(0,120),
      stage:String(item.stage||"").trim().slice(0,60),
      location:String(item.location||"").trim().slice(0,120),
      website:String(item.website||"").trim().slice(0,300),
      status:"pending_review"
    };
    if(payload.name.length<2||payload.description.length<10)throw new Error("Add a name and a description of at least 10 characters.");
    const {data,error}=await client.from("startup_listings").insert(payload).select("id").single();
    if(error)throw error;
    return data;
  }


  async function reviewStartupListing(listingId,statusValue){
    if(!client||!currentUser)throw new Error("Sign in to review Launchpad listings.");
    if(!["published","removed"].includes(statusValue))throw new Error("Invalid Launchpad review decision.");
    const {error}=await client.from("startup_listings").update({status:statusValue})
      .eq("id",listingId).in("status",["pending_review","draft"]);
    if(error)throw error;
  }

  async function createEvent(event){
    if(!client||!currentUser)throw new Error("Sign in to create an event.");
    const format=event.format==="In person"?"in_person":event.format==="Hybrid"?"hybrid":"online";
    const {data,error}=await client.from("events").insert({
      created_by:currentUser.id,title:String(event.title||"").trim(),description:String(event.description||""),
      format,location:String(event.location||""),starts_at:event.startsAt,
      capacity:Number(event.capacity)||null,visibility:"public",status:"pending_review",attendee_visibility:"hidden"
    }).select("id").single();
    if(error)throw error;
    return data;
  }
  async function createOpportunity(item){
    if(!client||!currentUser)throw new Error("Sign in to post an opportunity.");
    const kind=String(item.kind||"other").toLowerCase().replace(/[^a-z]+/g,"_");
    const {data,error}=await client.from("opportunities").insert({
      created_by:currentUser.id,kind,title:String(item.title||"").trim(),description:String(item.description||""),
      location:String(item.location||""),visibility:"public",status:"pending_review"
    }).select("id").single();
    if(error)throw error;
    return data;
  }
  async function createCommunity(community){
    if(!client||!currentUser)throw new Error("Sign in to propose a community.");
    const {data,error}=await client.from("communities").insert({
      created_by:currentUser.id,name:String(community.name||"").trim(),description:String(community.description||""),
      topic:String(community.topic||"Community"),visibility:"public",status:"pending_review"
    }).select("id").single();
    if(error)throw error;
    return data;
  }
  async function submitRoleApplication(role,reason,organizationId="",evidenceUrl=""){
    if(!client||!currentUser)throw new Error("Sign in to request a workspace.");
    const roleKey=Object.keys(roleLabels).find(key=>roleLabels[key]===role);
    if(!roleKey||["startup_enthusiast","tfn_admin","moderator"].includes(roleKey))throw new Error("That workspace cannot be requested through this form.");
    const evidence=String(evidenceUrl||"").trim();
    const payload={applicant_id:currentUser.id,role_key:roleKey,reason:String(reason||"").trim(),evidence:{},status:"pending"};
    if(roleKey==="e_cell"){
      if(!organizationId||!evidence)throw new Error("E-Cell applications need a verified institution and a supporting evidence link.");
      const {data:organization,error:organizationError}=await client.from("organizations").select("id").eq("id",organizationId).eq("verification_status","verified").single();
      if(organizationError||!organization)throw new Error("Choose an institution verified by TFN before requesting E-Cell access.");
      payload.organization_id=organizationId;
      payload.evidence={links:[evidence]};
    }
    const {data,error}=await client.from("role_applications").insert(payload).select("id").single();
    if(error)throw error;
    return data;
  }
  async function reviewRoleApplication(applicationId,decision,note=""){
    if(!client||!currentUser)throw new Error("Sign in to review role applications.");
    if(!["approved","rejected"].includes(decision))throw new Error("Invalid review decision.");
    const {error}=await client.rpc("review_role_application",{p_application_id:applicationId,p_decision:decision,p_review_note:String(note||"").trim()});
    if(error)throw error;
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
    },accountRoles,true);
    try{await refreshWorkspace();}
    catch(syncError){window.TFN_APP?.clearLiveData?.();status("SIGNED IN · LIVE DATA UNAVAILABLE","warning");console.error("TFN live workspace sync:",syncError.message);}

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
      status("SIGN IN · PREVIEW","preview");
    }
    client.auth.onAuthStateChange((event,session)=>{
      currentUser=session?.user||null;
      if(currentUser){
        Promise.resolve().then(()=>loadAccount(currentUser)).catch(error=>{
          status("ACCOUNT SYNC FAILED · PREVIEW","warning");console.error("TFN account sync:",error.message);
        });
      } else {
        accountRoles=["Startup Enthusiast"];
        window.TFN_APP?.resetPreview?.();
        window.TFN_APP?.applyAccount?.({name:"TFN member",headline:"",about:"",location:"",company:"",website:""},accountRoles,false);
        status("SIGNED OUT · PREVIEW","preview");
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
      website:String(profile.website||""),updated_at:new Date().toISOString(),
      ...(profile.company!==undefined?{company:String(profile.company||"")}: {}),
      ...(profile.visibility!==undefined?{visibility:String(profile.visibility)}:{})
    };
    const {data,error}=await client.from("profiles").update(payload).eq("user_id",currentUser.id).select("display_name,headline,about,location,company,website").single();
    if(error)throw error;
    return data;
  }


  async function saveDatingProfile(profile){
    if(!client||!currentUser)throw new Error("Sign in before editing Dating.");
    const payload={
      user_id:currentUser.id,
      display_name:String(profile.displayName||"").trim().slice(0,100),
      bio:String(profile.bio||"").trim().slice(0,1000),
      location:String(profile.location||"").trim().slice(0,100),
      interests:Array.isArray(profile.interests)?profile.interests.map(x=>String(x).trim()).filter(Boolean).slice(0,20):[],
      discoverable:Boolean(profile.discoverable),
      updated_at:new Date().toISOString()
    };
    if(!payload.display_name)throw new Error("Add a display name to your Dating profile.");
    const {data,error}=await client.from("dating_profiles").upsert(payload,{onConflict:"user_id"}).select("display_name,bio,location,interests,discoverable").single();
    if(error)throw error;
    return data;
  }
  async function expressDatingInterest(targetUserId){
    if(!client||!currentUser)throw new Error("Sign in to express interest.");
    const {data,error}=await client.rpc("express_dating_interest",{p_target_user_id:targetUserId});
    if(error)throw error;
    return data;
  }
  async function createReport(targetType,targetId,reason,details=""){
    if(!client||!currentUser)throw new Error("Sign in to report content.");
    const allowed=["profile","post","comment","message","organization","event","community"];
    if(!allowed.includes(targetType))throw new Error("This item cannot be reported.");
    if(!targetId)throw new Error("The item to report could not be identified.");
    const {data,error}=await client.from("reports").insert({
      reporter_id:currentUser.id,target_type:targetType,target_id:targetId,
      reason:String(reason||"").trim().slice(0,120),details:String(details||"").trim().slice(0,3000),status:"open"
    }).select("id").single();
    if(error)throw error;
    return data;
  }
  async function blockMember(targetUserId){
    if(!client||!currentUser)throw new Error("Sign in before blocking a member.");
    if(!targetUserId||targetUserId===currentUser.id)throw new Error("That member cannot be blocked.");
    const {error}=await client.from("blocks").upsert(
      {blocker_id:currentUser.id,blocked_id:targetUserId},
      {onConflict:"blocker_id,blocked_id",ignoreDuplicates:true}
    );
    if(error)throw error;
  }
  async function markNotificationRead(notificationId){
    if(!client||!currentUser)throw new Error("Sign in to manage notifications.");
    const {error}=await client.from("notifications").update({read_at:new Date().toISOString()})
      .eq("id",notificationId).eq("user_id",currentUser.id).is("read_at",null);
    if(error)throw error;
  }
  async function markAllNotificationsRead(){
    if(!client||!currentUser)throw new Error("Sign in to manage notifications.");
    const {error}=await client.from("notifications").update({read_at:new Date().toISOString()})
      .eq("user_id",currentUser.id).is("read_at",null);
    if(error)throw error;
  }

  async function saveNotificationPreferences(preferences){
    if(!client||!currentUser)throw new Error("Sign in to save notification preferences.");
    const payload={
      user_id:currentUser.id,
      connection_updates:preferences.connections!==false,
      event_updates:preferences.events!==false,
      opportunity_updates:preferences.opportunities!==false,
      community_updates:preferences.community!==false,
      email_digest:preferences.email===true,
      updated_at:new Date().toISOString()
    };
    const {data,error}=await client.from("notification_preferences").upsert(payload,{onConflict:"user_id"})
      .select("connection_updates,event_updates,opportunity_updates,community_updates,email_digest").single();
    if(error)throw error;
    return data;
  }
  async function reviewReport(reportId,statusValue){
    if(!client||!currentUser)throw new Error("Sign in to review reports.");
    const {error}=await client.rpc("review_report",{p_report_id:reportId,p_status:statusValue});
    if(error)throw error;
  }

  window.TFNBackend=Object.freeze({
    isConfigured:()=>configured,isAuthenticated:()=>Boolean(currentUser),isLive:()=>Boolean(client&&currentUser),getClient:()=>client,
    getAllowedRoles:allowedRoles,canUseRole,openAuthDialog:openAuth,saveProfile,refreshWorkspace,
    createPost,createClip,createComment,togglePostReaction,toggleFollow,createConnectionRequest,respondConnectionRequest,
    toggleCommunityMembership,registerEvent,cancelEvent,applyOpportunity,startConversation,sendMessage,
    createEvent,createOpportunity,createCommunity,createStartupListing,reviewStartupListing,submitRoleApplication,reviewRoleApplication,
    saveDatingProfile,expressDatingInterest,createReport,blockMember,markNotificationRead,
    markAllNotificationsRead,reviewReport,saveNotificationPreferences
  });
  init().catch(error=>{status("BACKEND INIT FAILED · PREVIEW","warning");console.error("TFN backend initialization:",error.message);});
})();
