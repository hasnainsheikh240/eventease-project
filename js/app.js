const events = [
 {id:1,title:"Neon Nights Music Festival",category:"Music",date:"2027-01-24",time:"6:30 PM",city:"Dubai, UAE",mode:"In person",price:89,currency:"USD",image:"https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80",description:"A high-energy night of live performances, immersive lighting and unforgettable festival moments. Join music lovers for a premium open-air experience.",featured:true},
 {id:2,title:"Global Innovation Summit",category:"Business",date:"2027-02-08",time:"9:00 AM",city:"London, UK",mode:"In person",price:149,currency:"USD",image:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",description:"Meet founders, innovators and industry leaders. Explore emerging ideas, practical workshops and meaningful networking opportunities.",featured:true},
 {id:3,title:"Art After Dark Exhibition",category:"Arts",date:"2027-01-18",time:"7:00 PM",city:"Paris, France",mode:"In person",price:25,currency:"EUR",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80",description:"Discover contemporary art, bold installations and creative voices in an atmospheric evening exhibition.",featured:true},
 {id:4,title:"World Street Food Carnival",category:"Food",date:"2027-02-14",time:"12:00 PM",city:"Singapore",mode:"In person",price:35,currency:"SGD",image:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",description:"Taste your way around the world with street-food favourites, chef pop-ups and live entertainment.",featured:false},
 {id:5,title:"Future of Digital Design",category:"Business",date:"2027-01-29",time:"3:00 PM",city:"Online",mode:"Online",price:19,currency:"USD",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",description:"A practical online session exploring the tools, systems and creative thinking shaping the next era of digital design.",featured:false},
 {id:6,title:"Champions Tennis Experience",category:"Sports",date:"2027-03-06",time:"4:00 PM",city:"Melbourne, Australia",mode:"In person",price:75,currency:"AUD",image:"https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80",description:"Enjoy an exciting day of competitive tennis, fan activities and a vibrant sporting atmosphere.",featured:false},
 {id:7,title:"Jazz & Rooftop Stories",category:"Music",date:"2027-02-20",time:"8:00 PM",city:"New York, USA",mode:"In person",price:55,currency:"USD",image:"https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80",description:"An intimate rooftop jazz evening with talented musicians, city views and a relaxed premium atmosphere.",featured:false},
 {id:8,title:"Mindful Living Online Workshop",category:"Arts",date:"2027-02-02",time:"11:00 AM",city:"Online",mode:"Online",price:15,currency:"USD",image:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80",description:"Take a pause and learn accessible techniques for creativity, focus and mindful everyday routines.",featured:false}
];

let selectedEvent = null;
let activeCategory = "All";
let activeMode = "All";
let searchTerm = "";
let locationTerm = "";
let bookings = JSON.parse(localStorage.getItem("eventease_bookings") || "[]");
const eventModal = new bootstrap.Modal(document.getElementById("eventModal"));
const checkoutModal = new bootstrap.Modal(document.getElementById("checkoutModal"));
const bookingsModal = new bootstrap.Modal(document.getElementById("bookingsModal"));
const money = (e) => new Intl.NumberFormat("en-US",{style:"currency",currency:e.currency,maximumFractionDigits:0}).format(e.price);
const prettyDate = (date) => new Date(date+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});

function renderEvents(){
 let list = events.filter(e => (activeCategory==="All"||e.category===activeCategory) && (activeMode==="All"||e.mode===activeMode) && (`${e.title} ${e.category} ${e.city}`.toLowerCase().includes(searchTerm)) && e.city.toLowerCase().includes(locationTerm));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="date") list.sort((a,b)=>a.date.localeCompare(b.date));
 if(sort==="price-low") list.sort((a,b)=>a.price-b.price);
 if(sort==="price-high") list.sort((a,b)=>b.price-a.price);
 if(sort==="featured") list.sort((a,b)=>Number(b.featured)-Number(a.featured));
 document.getElementById("resultsCount").textContent = `Showing ${list.length} event${list.length===1?"":"s"}`;
 document.getElementById("eventGrid").innerHTML = list.map(e=>`
 <div class="col-md-6 col-xl-3"><article class="event-card" onclick="showEvent(${e.id})">
  <div class="event-image-wrap"><img class="event-image" src="${e.image}" alt="${e.title}" loading="lazy"><span class="event-badge">${e.category}</span><button class="save-btn" aria-label="Save event" onclick="toggleSave(event,${e.id},this)"><i class="bi bi-heart"></i></button></div>
  <div class="event-info"><div class="event-date">${prettyDate(e.date)} · ${e.time}</div><h3 class="event-title">${e.title}</h3><div class="event-meta"><span><i class="bi bi-geo-alt"></i>${e.city}</span><span><i class="bi bi-broadcast"></i>${e.mode}</span></div><div class="event-bottom"><div class="event-price">${money(e)} <small>/ person</small></div><span class="view-link">View details <i class="bi bi-arrow-up-right"></i></span></div></div>
 </article></div>`).join("");
 document.getElementById("emptyState").classList.toggle("d-none",list.length!==0);
}
function showEvent(id){
 selectedEvent=events.find(e=>e.id===id);
 document.getElementById("eventModalBody").innerHTML=`<img class="modal-event-img mb-3" src="${selectedEvent.image}" alt="${selectedEvent.title}"><div class="event-date">${prettyDate(selectedEvent.date)} · ${selectedEvent.time}</div><h3 class="fw-bold mt-2">${selectedEvent.title}</h3><div class="event-meta mb-3"><span><i class="bi bi-geo-alt"></i>${selectedEvent.city}</span><span><i class="bi bi-broadcast"></i>${selectedEvent.mode}</span><span><i class="bi bi-tag"></i>${selectedEvent.category}</span></div><p class="modal-event-desc">${selectedEvent.description}</p><div class="d-flex align-items-center justify-content-between border-top pt-3 mt-3"><div><div class="small text-secondary">Ticket price</div><div class="fs-4 fw-bold">${money(selectedEvent)}</div></div><button class="btn btn-primary rounded-pill px-4" onclick="startCheckout()">Book ticket <i class="bi bi-arrow-right ms-1"></i></button></div>`;
 eventModal.show();
}
function startCheckout(){
 eventModal.hide();
 document.getElementById("checkoutSummary").innerHTML=`<strong>${selectedEvent.title}</strong><span>${money(selectedEvent)}</span>`;
 document.getElementById("checkoutForm").reset();
 togglePaymentFields();
 setTimeout(()=>checkoutModal.show(),250);
}
function togglePaymentFields(){
 const method=document.querySelector('input[name="payment"]:checked').value;
 document.getElementById("cardFields").classList.toggle("d-none",method!=="Card");
 document.getElementById("paypalNote").classList.toggle("d-none",method!=="PayPal");
}
document.querySelectorAll('input[name="payment"]').forEach(r=>r.addEventListener("change",togglePaymentFields));
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();
 const booking={ref:"EE"+Date.now().toString().slice(-7),eventId:selectedEvent.id,eventTitle:selectedEvent.title,customer:document.getElementById("customerName").value.trim(),email:document.getElementById("customerEmail").value.trim(),payment:document.querySelector('input[name="payment"]:checked').value,price:money(selectedEvent),date:selectedEvent.date};
 bookings.unshift(booking);localStorage.setItem("eventease_bookings",JSON.stringify(bookings));updateBookingDot();checkoutModal.hide();showToast("Booking confirmed! Your demo ticket is saved.");renderBookings();
});
function renderBookings(){
 const body=document.getElementById("bookingsBody");
 body.innerHTML=bookings.length?bookings.map(b=>`<div class="booking-item d-flex justify-content-between align-items-center gap-3"><div><h6>${b.eventTitle}</h6><p>${prettyDate(b.date)} · ${b.price} · ${b.payment}</p><p>Ref: ${b.ref}</p></div><span class="booking-tag">Confirmed</span></div>`).join(""):`<div class="text-center py-5"><i class="bi bi-ticket-perforated fs-1 text-secondary"></i><h6 class="mt-3 fw-bold">No bookings yet</h6><p class="small text-secondary">Your confirmed demo tickets will appear here.</p></div>`;
}
function updateBookingDot(){document.getElementById("bookingDot").style.display=bookings.length?"block":"none";}
function toggleSave(ev,id,button){ev.stopPropagation();button.classList.toggle("saved");button.innerHTML=button.classList.contains("saved")?'<i class="bi bi-heart-fill"></i>':'<i class="bi bi-heart"></i>';showToast(button.classList.contains("saved")?"Event saved to your favourites (session only).":"Removed from favourites.");}
function showToast(message){document.getElementById("toastMessage").textContent=message;bootstrap.Toast.getOrCreateInstance(document.getElementById("liveToast")).show();}
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeCategory=btn.dataset.category;renderEvents();}));
document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-chip").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeMode=btn.dataset.filter;renderEvents();}));
document.getElementById("searchBtn").addEventListener("click",()=>{searchTerm=document.getElementById("searchInput").value.trim().toLowerCase();locationTerm=document.getElementById("locationInput").value.trim().toLowerCase();renderEvents();document.querySelector(".events-section").scrollIntoView({behavior:"smooth"});});
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchBtn").click();});
document.getElementById("sortSelect").addEventListener("change",renderEvents);
document.getElementById("clearFilters").addEventListener("click",()=>{activeCategory="All";activeMode="All";searchTerm="";locationTerm="";document.getElementById("searchInput").value="";document.getElementById("locationInput").value="";document.querySelectorAll(".category-card,.filter-chip").forEach(x=>x.classList.remove("active"));document.querySelector('[data-category="All"]').classList.add("active");document.querySelector('[data-filter="All"]').classList.add("active");renderEvents();});
document.getElementById("openBookings").addEventListener("click",()=>{renderBookings();bookingsModal.show();});
document.getElementById("year").textContent=new Date().getFullYear();
updateBookingDot();renderEvents();
