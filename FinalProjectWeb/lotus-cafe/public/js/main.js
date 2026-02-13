// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar Background Change on Scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  if (window.scrollY > 100) {
    navbar.style.backgroundColor = "rgba(33, 37, 41, 0.95)";
  } else {
    navbar.style.backgroundColor = "rgba(33, 37, 41, 1)";
  }
});

// Active Navigation Link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (
      current &&
      link.getAttribute("href") &&
      link.getAttribute("href").includes(current)
    ) {
      link.classList.add("active");
    }
  });
});

// Category click (werkt ook voor dynamische knoppen)
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".category-btn");
  if (!btn) return;

  document
    .querySelectorAll(".category-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  CURRENT_CATEGORY = btn.dataset.category || "all";
  displayMenu(ALL_MENU_ITEMS, CURRENT_CATEGORY);
});

document.querySelectorAll(".gallery-item img").forEach((img) => {
  img.addEventListener("click", function () {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <span class="close-lightbox">&times;</span>
        <img src="${this.src}" alt="${this.alt}">
      </div>
    `;
    document.body.appendChild(lightbox);

    lightbox
      .querySelector(".close-lightbox")
      .addEventListener("click", () => lightbox.remove());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.remove();
    });
  });
});

// Add Lightbox Styles Dynamically
const style = document.createElement("style");
style.textContent = `
  .lightbox {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(0,0,0,0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.3s ease;
  }
  .lightbox-content { position: relative; max-width: 90%; max-height: 90%; }
  .lightbox-content img { width: 100%; height: auto; border-radius: 10px; }
  .close-lightbox {
    position: absolute;
    top: -40px; right: 0;
    color: white;
    font-size: 40px;
    cursor: pointer;
  }
`;
document.head.appendChild(style);

// This for categories the menu items
function filterMenu(category){
  const items = document.querySelectorAll(".menu-item");
  items.forEach(function(item){
    if(category ==="all"){
      item.style.display = "flex";
    }else{
      if(item.classList.contains(category)){
        item.style.display="flex";

      }
      else{
        item.style.display="none";

      }
    }
  });
}

// Add to Order Button Handler
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".add-to-order");
  if (!btn) return;

  const itemName = btn.getAttribute("data-name") || "Item";

  const toast = document.createElement("div");
  toast.className = "alert alert-success position-fixed bottom-0 end-0 m-3";
  toast.style.zIndex = "9999";
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${itemName} added to order!`;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
});

// Error handler for images
document.addEventListener(
  "error",
  function (e) {
    if (e.target.tagName === "IMG") {
      e.target.src =
        "https://via.placeholder.com/600x400?text=Image+Not+Available";
    }
  },
  true,
);
// Inilize supbase content  
const supabaseURL = "https://gvbqweldfqikwoxthbgw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2YnF3ZWxkZnFpa3dveHRoYmd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4MTQ0NDEsImV4cCI6MjA4NjM5MDQ0MX0.Z1aWX9lVyqI7XRYzsjyryEcL9s7e-XBZ6lx2pOnByC4";
const mySupabase = window.supabase.createClient(supabaseURL, supabaseKey);
// For Reservation Table
document
  .getElementById("reservationForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = document.getElementById("Name").value;
    const phone = document.getElementById("Phone").value;
    const guests = document.getElementById("Guests").value;
    const date = document.getElementById("Date").value;
    const time = document.getElementById("Time").value;
    console.log("Sending data...");
    const { data, error } = await mySupabase.from("Reservations").insert([
      {
        Name: name,
        Phone: phone,
        Date: date,
        Time: time,
        Guests: guests,
      },
    ]);
    if (error) {
      console.error("Error inserting:", error.message);
      alert("Unable to submit your Reservestions" + error.message);
    } else {
      console.log("Insert siccessfully:", data);
      alert("Reservations okey^_^");
      document.getElementById("reservationForm").reset();
    }
  });
  // For Contact Table
  document
  .getElementById("contactForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const nameCustomer = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const phoneCustomer = document.getElementById("contactPhone").value;
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessageText").value;
    console.log("Sending data...");
    const { data, error } = await mySupabase.from("Contact").insert([
      {
        Name: nameCustomer,
        Email: email,
        Phone: phoneCustomer,
        Subject: subject,
        Message: message,
      },
    ]);
    if (error) {
      console.error("Error inserting:", error.message);
      alert("Unable to submit your Detials" + error.message);
    } else {
      console.log("Insert siccessfully:", data);
      alert("Contact Data okey^_^");
      document.getElementById("contactForm").reset();
    }
  });
