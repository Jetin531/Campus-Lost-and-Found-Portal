const API_URL = "https://campus-lost-and-found-portal-1-fsns.onrender.com/api/items";
const itemsContainer = document.getElementById("itemsContainer");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");
const dateSort = document.getElementById("dateSort");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

async function fetchItems() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Unable to load items");
        displayItems(data.items || []);
    } catch (error) {
        itemsContainer.innerHTML = `<p class="empty-state">${error.message}. Please check that the backend is running.</p>`;
    }
}

function displayItems(items) {
    itemsContainer.innerHTML = "";
    if (!items || items.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-state">No matching items found.</p>';
        return;
    }
    const sortedItems = [...items];
    if (dateSort.value === "newest") sortedItems.sort((a,b) => new Date(b.date)-new Date(a.date));
    if (dateSort.value === "oldest") sortedItems.sort((a,b) => new Date(a.date)-new Date(b.date));
    sortedItems.forEach(item => {
        const card = document.createElement("article"); card.className = "item-card";
        const title = document.createElement("h3"); title.textContent = item.itemName;
        const desc = document.createElement("p"); desc.textContent = item.description;
        const category = document.createElement("p"); category.textContent = `Category: ${item.category}`;
        const location = document.createElement("p"); location.textContent = `Location: ${item.location}`;
        const date = document.createElement("p"); date.textContent = `Date: ${new Date(item.date).toLocaleDateString()}`;
        const type = document.createElement("span"); type.className = `pill ${item.type === 'lost' ? 'pill-lost' : 'pill-found'}`; type.textContent = item.type;
        const status = document.createElement("span"); status.className = `pill ${item.status === 'active' ? 'pill-active' : ''}`; status.textContent = item.status;
        card.append(title,desc,category,location,date,type,status);
        if (item.type === "found" && item.status === "active") { const link=document.createElement("a"); link.href=`claim.html?id=${item._id}`; link.className="btn btn-primary btn-small"; link.textContent="Claim This Item"; const actions=document.createElement("div"); actions.className="card-actions"; actions.append(link); card.append(actions); }
        itemsContainer.append(card);
    });
}

async function searchItems() {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.append("search", searchInput.value.trim());
    if (locationFilter.value.trim()) params.append("location", locationFilter.value.trim());
    if (categoryFilter.value) params.append("category", categoryFilter.value);
    if (typeFilter.value) params.append("type", typeFilter.value);
    try { const response=await fetch(`${API_URL}?${params.toString()}`); const data=await response.json(); if(!response.ok) throw new Error(data.message || "Search failed"); displayItems(data.items || []); }
    catch(error){ itemsContainer.innerHTML=`<p class="empty-state">${error.message}</p>`; }
}
searchBtn.addEventListener("click", searchItems);
[searchInput,locationFilter].forEach(input=>input.addEventListener("keydown",event=>{if(event.key==="Enter")searchItems();}));
dateSort.addEventListener("change", searchItems);
clearBtn.addEventListener("click",()=>{searchInput.value="";locationFilter.value="";categoryFilter.value="";typeFilter.value="";dateSort.value="";fetchItems();});
fetchItems();

const token=localStorage.getItem("token");
if(token){document.getElementById("loginNav").hidden=true;document.getElementById("registerNav").hidden=true;document.getElementById("logoutNav").hidden=false;document.getElementById("logoutNav").addEventListener("click",event=>{event.preventDefault();localStorage.removeItem("token");window.location.reload();});
 fetch("https://campus-lost-and-found-portal-1-fsns.onrender.com/api/users/profile",{headers:{Authorization:`Bearer ${token}`}}).then(r=>r.json()).then(data=>{if(data.user?.role==="admin")document.getElementById("adminNav").hidden=false;}).catch(()=>{});
}
