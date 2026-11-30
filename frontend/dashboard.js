const API="https://campus-lost-and-found-portal-1-fsns.onrender.com/api"; const token=localStorage.getItem("token");
const itemsBox=document.getElementById("myItemsContainer"); const claimsBox=document.getElementById("myClaimsContainer");
if(!token) window.location.href="login.html";
document.getElementById("logoutBtn").addEventListener("click",e=>{e.preventDefault();localStorage.removeItem("token");window.location.href="index.html";});
function statusPill(status){const span=document.createElement("span");span.className=`pill pill-${status}`;span.textContent=status;return span;}
function makeRow(title,detail,status){const row=document.createElement("div");row.className="data-row";const info=document.createElement("div");const h=document.createElement("h4");h.textContent=title;const p=document.createElement("p");p.textContent=detail;info.append(h,p);row.append(info,statusPill(status));return row;}
async function loadDashboard(){if(!token)return;try{
 const [profileRes,itemsRes,claimsRes]=await Promise.all([fetch(`${API}/users/profile`,{headers:{Authorization:`Bearer ${token}`}}),fetch(`${API}/items/my-items`,{headers:{Authorization:`Bearer ${token}`}}),fetch(`${API}/claims/my-claims`,{headers:{Authorization:`Bearer ${token}`}})]);
 const profile=await profileRes.json(),itemsData=await itemsRes.json(),claimsData=await claimsRes.json();
 if(!profileRes.ok||!itemsRes.ok||!claimsRes.ok)throw new Error(profile.message||itemsData.message||claimsData.message||"Unable to load dashboard");
 const items=itemsData.items||[],claims=claimsData.claims||[];const name=profile.user?.name||"Student";document.getElementById("welcomeName").textContent=name+"!";document.getElementById("userName").textContent=name;
 document.getElementById("reportedCount").textContent=items.length;document.getElementById("claimsCount").textContent=claims.length;document.getElementById("approvedCount").textContent=claims.filter(c=>c.status==="approved").length;document.getElementById("pendingCount").textContent=claims.filter(c=>c.status==="pending").length;
 itemsBox.innerHTML="";if(!items.length)itemsBox.innerHTML='<p class="empty-state">You have not reported any items yet.</p>';else items.slice(0,6).forEach(item=>itemsBox.append(makeRow(item.itemName,`${item.category} · ${item.location}`,item.status)));
 claimsBox.innerHTML="";if(!claims.length)claimsBox.innerHTML='<p class="empty-state">You have not submitted any claims yet.</p>';else claims.slice(0,6).forEach(claim=>claimsBox.append(makeRow(claim.item?.itemName||"Item details unavailable",claim.message,claim.status)));
 }catch(error){itemsBox.textContent=error.message;claimsBox.textContent=error.message;}}
loadDashboard();
