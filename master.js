// ─── Loader ───────────────────────────────────────────────────────────────────
window.addEventListener("load", () => {
  document.querySelector(".loader").style.display = "none";
});

// ─── Cars Data ────────────────────────────────────────────────────────────────
const cars = [
  // ── Luxury ──
  {
    name: "BMW M4 Competition",
    brand: "BMW",
    cat: "luxury",
    hp: 503,
    fuel: "Petrol",
    miles: 12000,
    price: 65000,
    rent: 280,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Audi RS7 Sportback",
    brand: "Audi",
    cat: "luxury",
    hp: 591,
    fuel: "Petrol",
    miles: 8500,
    price: 89000,
    rent: 350,
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800"
  },
  {
    name: "Mercedes-Benz S-Class",
    brand: "Mercedes",
    cat: "luxury",
    hp: 429,
    fuel: "Petrol",
    miles: 15000,
    price: 110000,
    rent: 420,
    img: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800"
  },
  {
    name: "Bentley Continental GT",
    brand: "Bentley",
    cat: "luxury",
    hp: 542,
    fuel: "Petrol",
    miles: 6000,
    price: 215000,
    rent: 750,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Rolls-Royce Ghost",
    brand: "Rolls-Royce",
    cat: "luxury",
    hp: 563,
    fuel: "Petrol",
    miles: 4200,
    price: 330000,
    rent: 1200,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },

  // ── Sport ──
  {
    name: "Porsche 911 GT3",
    brand: "Porsche",
    cat: "sport",
    hp: 502,
    fuel: "Petrol",
    miles: 5000,
    price: 145000,
    rent: 590,
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=800"
  },
  {
    name: "Ferrari F8 Tributo",
    brand: "Ferrari",
    cat: "sport",
    hp: 710,
    fuel: "Petrol",
    miles: 3200,
    price: 280000,
    rent: 980,
    img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=800"
  },
  {
    name: "Lamborghini Huracán",
    brand: "Lamborghini",
    cat: "sport",
    hp: 631,
    fuel: "Petrol",
    miles: 4100,
    price: 265000,
    rent: 920,
    img: "https://images.unsplash.com/photo-1512036666432-2181c1f26420?q=80&w=800"
  },
  {
    name: "McLaren 720S",
    brand: "McLaren",
    cat: "sport",
    hp: 710,
    fuel: "Petrol",
    miles: 6200,
    price: 310000,
    rent: 1050,
    img: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?q=80&w=800"
  },
  {
    name: "Ford Mustang GT500",
    brand: "Ford",
    cat: "sport",
    hp: 760,
    fuel: "Petrol",
    miles: 9800,
    price: 78000,
    rent: 310,
    img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800"
  },
  {
    name: "Chevrolet Corvette Z06",
    brand: "Chevrolet",
    cat: "sport",
    hp: 670,
    fuel: "Petrol",
    miles: 7600,
    price: 112000,
    rent: 420,
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800"
  },

  // ── SUV ──
  {
    name: "Range Rover Autobiography",
    brand: "Land Rover",
    cat: "suv",
    hp: 523,
    fuel: "Petrol",
    miles: 22000,
    price: 135000,
    rent: 490,
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800"
  },
  {
    name: "BMW X7 M60i",
    brand: "BMW",
    cat: "suv",
    hp: 523,
    fuel: "Petrol",
    miles: 18000,
    price: 115000,
    rent: 430,
    img: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?q=80&w=800"
  },
  {
    name: "Lamborghini Urus",
    brand: "Lamborghini",
    cat: "suv",
    hp: 641,
    fuel: "Petrol",
    miles: 11000,
    price: 230000,
    rent: 820,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Porsche Cayenne Turbo",
    brand: "Porsche",
    cat: "suv",
    hp: 541,
    fuel: "Petrol",
    miles: 14000,
    price: 125000,
    rent: 460,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Cadillac Escalade Sport",
    brand: "Cadillac",
    cat: "suv",
    hp: 420,
    fuel: "Petrol",
    miles: 25000,
    price: 98000,
    rent: 380,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },

  // ── Electric ──
  {
    name: "Tesla Model S Plaid",
    brand: "Tesla",
    cat: "electric",
    hp: 1020,
    fuel: "Electric",
    miles: 10000,
    price: 95000,
    rent: 360,
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800"
  },
  {
    name: "Tesla Model 3 Performance",
    brand: "Tesla",
    cat: "electric",
    hp: 450,
    fuel: "Electric",
    miles: 28000,
    price: 56000,
    rent: 220,
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800"
  },
  {
    name: "Porsche Taycan Turbo S",
    brand: "Porsche",
    cat: "electric",
    hp: 750,
    fuel: "Electric",
    miles: 9000,
    price: 188000,
    rent: 680,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Rivian R1T Adventure",
    brand: "Rivian",
    cat: "electric",
    hp: 835,
    fuel: "Electric",
    miles: 16000,
    price: 72000,
    rent: 290,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Mercedes EQS 580",
    brand: "Mercedes",
    cat: "electric",
    hp: 516,
    fuel: "Electric",
    miles: 12000,
    price: 125000,
    rent: 450,
    img: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800"
  },

  // ── Classic ──
  {
    name: "Ford Mustang 1967",
    brand: "Ford",
    cat: "classic",
    hp: 320,
    fuel: "Petrol",
    miles: 95000,
    price: 48000,
    rent: 190,
    img: "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?q=80&w=800"
  },
  {
    name: "Chevrolet Camaro 1969",
    brand: "Chevrolet",
    cat: "classic",
    hp: 375,
    fuel: "Petrol",
    miles: 112000,
    price: 55000,
    rent: 210,
    img: "https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?q=80&w=800"
  },
  {
    name: "Porsche 911 Carrera 1973",
    brand: "Porsche",
    cat: "classic",
    hp: 210,
    fuel: "Petrol",
    miles: 88000,
    price: 120000,
    rent: 450,
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=800"
  },
  {
    name: "Ferrari 308 GTS",
    brand: "Ferrari",
    cat: "classic",
    hp: 255,
    fuel: "Petrol",
    miles: 74000,
    price: 95000,
    rent: 380,
    img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=800"
  },
  {
    name: "Mercedes 300SL Gullwing",
    brand: "Mercedes",
    cat: "classic",
    hp: 215,
    fuel: "Petrol",
    miles: 62000,
    price: 1200000,
    rent: 1800,
    img: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800"
  },

  // ── Sedan ──
  {
    name: "BMW 5 Series M Sport",
    brand: "BMW",
    cat: "sedan",
    hp: 335,
    fuel: "Petrol",
    miles: 32000,
    price: 62000,
    rent: 240,
    img: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?q=80&w=800"
  },
  {
    name: "Audi A8 L Quattro",
    brand: "Audi",
    cat: "sedan",
    hp: 335,
    fuel: "Petrol",
    miles: 27000,
    price: 88000,
    rent: 340,
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800"
  },
  {
    name: "Mercedes E-Class AMG",
    brand: "Mercedes",
    cat: "sedan",
    hp: 429,
    fuel: "Petrol",
    miles: 21000,
    price: 79000,
    rent: 310,
    img: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=800"
  },
  {
    name: "Genesis G90 Ultimate",
    brand: "Genesis",
    cat: "sedan",
    hp: 409,
    fuel: "Petrol",
    miles: 18000,
    price: 92000,
    rent: 360,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    name: "Cadillac CT5-V Blackwing",
    brand: "Cadillac",
    cat: "sedan",
    hp: 668,
    fuel: "Petrol",
    miles: 14000,
    price: 84000,
    rent: 330,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  }
];

// ─── Badge colours per category ───────────────────────────────────────────────
const badgeColors = {
  luxury:   "#c0a020",
  sport:    "#e63333",
  suv:      "#2a7a2a",
  electric: "#1a6bcc",
  classic:  "#7a3a8a",
  sedan:    "#cc6600"
};

// ─── Build a single card HTML ─────────────────────────────────────────────────
function buildCard(car) {
  const color = badgeColors[car.cat] || "#555";
  const priceFormatted = car.price.toLocaleString();
  return `
    <div class="car-card" data-cat="${car.cat}" data-name="${car.name.toLowerCase()}" data-brand="${car.brand.toLowerCase()}">
      <span class="badge" style="background:${color}">${car.cat.charAt(0).toUpperCase() + car.cat.slice(1)}</span>
      <img src="${car.img}" alt="${car.name}" loading="lazy">
      <div class="car-info">
        <div class="car-meta">
          <span><i class="fa-solid fa-bolt"></i> ${car.hp} HP</span>
          <span><i class="fa-solid fa-gas-pump"></i> ${car.fuel}</span>
          <span><i class="fa-solid fa-road"></i> ${car.miles.toLocaleString()} mi</span>
        </div>
        <h3>${car.name}</h3>
        <p class="price">$${priceFormatted} <span class="rp">/ from $${car.rent}/day</span></p>
        <div class="buttons">
          <button class="rent" data-car="${car.name}">Rent</button>
          <button class="buy" data-car="${car.name}">Buy</button>
        </div>
      </div>
    </div>
  `;
}

// ─── Render cards into #carGrid ───────────────────────────────────────────────
function renderCards(list) {
  const grid = document.getElementById("carGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;color:#999">No cars found.</p>`;
    return;
  }
  grid.innerHTML = list.map(buildCard).join("");

  // Attach rent/buy handlers to freshly rendered buttons
  grid.querySelectorAll(".rent").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`🚗 Rental booking opened for ${btn.dataset.car}!`);
    });
  });
  grid.querySelectorAll(".buy").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`💳 Purchase request sent for ${btn.dataset.car}!`);
    });
  });
}

// Initial render – all cars
renderCards(cars);

// ─── Category filter buttons ──────────────────────────────────────────────────
document.querySelectorAll(".cf[data-f]").forEach(btn => {
  btn.addEventListener("click", () => {
    // Toggle active class
    document.querySelectorAll(".cf").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.f;
    const filtered = filter === "all" ? cars : cars.filter(c => c.cat === filter);
    renderCards(filtered);
  });
});

// ─── Search ───────────────────────────────────────────────────────────────────
document.querySelector(".search-box button").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!query) {
    renderCards(cars);
    return;
  }
  const results = cars.filter(
    c => c.name.toLowerCase().includes(query) || c.brand.toLowerCase().includes(query)
  );
  // Reset filter buttons to "All"
  document.querySelectorAll(".cf").forEach(b => b.classList.remove("active"));
  document.querySelector('.cf[data-f="all"]').classList.add("active");
  renderCards(results);
});

// Also search on Enter key
document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") document.querySelector(".search-box button").click();
});

// ─── Stats counter animation ──────────────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.closest(".stat").querySelector("p").textContent.startsWith("%") ? "" : "+";
  let count = 0;
  const step = Math.ceil(target / 80);
  const interval = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count + suffix;
    if (count >= target) clearInterval(interval);
  }, 20);
}

// Trigger counters when stats section scrolls into view
const statsSection = document.querySelector(".stats");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".stat h2[data-target]").forEach(animateCounter);
      observer.unobserve(statsSection);
    }
  });
}, { threshold: 0.3 });
observer.observe(statsSection);

// ─── Compare ──────────────────────────────────────────────────────────────────

// Populate dropdowns with car names after cars array is defined
function populateCompareDropdowns() {
  const s1 = document.getElementById("c1");
  const s2 = document.getElementById("c2");
  if (!s1 || !s2) return;
  const opts = cars.map(c => `<option value="${c.name}">${c.name}</option>`).join("");
  s1.innerHTML = `<option value="">Select Car 1</option>${opts}`;
  s2.innerHTML = `<option value="">Select Car 2</option>${opts}`;
}
populateCompareDropdowns();

function winner(a, b, higherBetter = true) {
  if (a === b) return ["tie", "tie"];
  const aWins = higherBetter ? a > b : a < b;
  return aWins ? ["win", "lose"] : ["lose", "win"];
}

function formatVal(val, suffix = "") {
  return typeof val === "number" ? val.toLocaleString() + suffix : val;
}

document.getElementById("compareBtn").addEventListener("click", () => {
  const v1 = document.getElementById("c1").value;
  const v2 = document.getElementById("c2").value;
  const result = document.getElementById("compareResult");

  if (!v1 || !v2) {
    result.innerHTML = `<p class="compare-error">Please select two cars to compare.</p>`;
    return;
  }
  if (v1 === v2) {
    result.innerHTML = `<p class="compare-error">Please select two different cars.</p>`;
    return;
  }

  const a = cars.find(c => c.name === v1);
  const b = cars.find(c => c.name === v2);

  const specs = [
    { label: "Category",    aVal: a.cat,   bVal: b.cat,   suffix: "",  higherBetter: null },
    { label: "Horsepower",  aVal: a.hp,    bVal: b.hp,    suffix: " HP", higherBetter: true },
    { label: "Fuel Type",   aVal: a.fuel,  bVal: b.fuel,  suffix: "",  higherBetter: null },
    { label: "Mileage",     aVal: a.miles, bVal: b.miles, suffix: " mi", higherBetter: false },
    { label: "Buy Price",   aVal: a.price, bVal: b.price, suffix: "",  higherBetter: false },
    { label: "Rental/Day",  aVal: a.rent,  bVal: b.rent,  suffix: "/day", higherBetter: false },
  ];

  const rows = specs.map(s => {
    let aCls = "", bCls = "";
    if (s.higherBetter !== null && s.aVal !== s.bVal) {
      [aCls, bCls] = winner(
        typeof s.aVal === "string" ? s.aVal : s.aVal,
        typeof s.bVal === "string" ? s.bVal : s.bVal,
        s.higherBetter
      );
    }
    const aDisplay = typeof s.aVal === "number"
      ? (s.label.includes("Price") ? "$" + s.aVal.toLocaleString() : s.aVal.toLocaleString() + s.suffix)
      : s.aVal + s.suffix;
    const bDisplay = typeof s.bVal === "number"
      ? (s.label.includes("Price") ? "$" + s.bVal.toLocaleString() : s.bVal.toLocaleString() + s.suffix)
      : s.bVal + s.suffix;

    return `<tr>
      <td class="cv ${aCls}">${aDisplay}${aCls === "win" ? ' <span class="crown">★</span>' : ""}</td>
      <td class="spec-label">${s.label}</td>
      <td class="cv ${bCls}">${bDisplay}${bCls === "win" ? ' <span class="crown">★</span>' : ""}</td>
    </tr>`;
  }).join("");

  result.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>
              <img src="${a.img}" alt="${a.name}">
              <span>${a.name}</span>
            </th>
            <th class="spec-head">Spec</th>
            <th>
              <img src="${b.img}" alt="${b.name}">
              <span>${b.name}</span>
            </th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;

  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ─── Newsletter ───────────────────────────────────────────────────────────────
document.querySelector(".newsletter button").addEventListener("click", () => {
  alert("Subscribed Successfully!");
});

// ─── Dark Mode Toggle ─────────────────────────────────────────────────────────
const darkBtn = document.createElement("button");
darkBtn.innerHTML = "🌙";
darkBtn.style.cssText = "position:fixed;bottom:20px;right:20px;padding:10px 14px;border-radius:50%;border:none;background:#111;color:#fff;font-size:18px;cursor:pointer;z-index:999;box-shadow:0 4px 12px rgba(0,0,0,.3)";
document.body.appendChild(darkBtn);
darkBtn.onclick = () => document.body.classList.toggle("dark");

// ─── NAV ──────────────────────────────────────────────────────────────────────

// Smooth scroll for all nav links
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const href = link.getAttribute("href");
    const target = document.querySelector(href);
    if (!target) return;

    // If link has a data-filter, trigger that category filter after scroll
    const filter = link.dataset.filter;
    if (filter) {
      const btn = document.querySelector(`.cf[data-f="${filter}"]`);
      if (btn) btn.click();
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // Close mobile nav if open
    document.getElementById("mainNav").classList.remove("open");
  });
});

// Active link on scroll
const sections = [
  document.getElementById("home"),
  document.getElementById("cars"),
  document.getElementById("compare"),
  document.getElementById("contact"),
];

const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav() {
  const scrollY = window.scrollY + 100;
  let current = "home";

  sections.forEach(sec => {
    if (sec && sec.offsetTop <= scrollY) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveNav);
setActiveNav();

// Sticky header shadow on scroll
window.addEventListener("scroll", () => {
  document.querySelector("header").classList.toggle("scrolled", window.scrollY > 10);
});

// Hamburger menu toggle
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Close nav when clicking outside
document.addEventListener("click", e => {
  const nav = document.getElementById("mainNav");
  const burger = document.getElementById("hamburger");
  if (!nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove("open");
  }
});

// ─── AUTH STATE ───────────────────────────────────────────────────────────────

function getSession() {
  return JSON.parse(sessionStorage.getItem("carhub_user") || "null");
}

function logout() {
  sessionStorage.removeItem("carhub_user");
  localStorage.removeItem("carhub_remember");
  window.location.href = "auth.html";
}

// Always remove the old inline modals — we use the dedicated auth page now
["loginModal", "registerModal"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.remove();
});

(function updateHeaderForAuth() {
  const user = getSession();
  const btnWrap = document.querySelector(".header-buttons");
  if (!btnWrap) return;

  const loginBtn    = document.querySelector(".login-btn");
  const registerBtn = document.querySelector(".register-btn");

  if (user) {
    // Hide login/register, show greeting + logout
    if (loginBtn)    loginBtn.style.display    = "none";
    if (registerBtn) registerBtn.style.display = "none";

    const greeting = document.createElement("div");
    greeting.className = "user-greeting";
    greeting.innerHTML = `
      <span class="greeting-name">
        <i class="fa fa-circle-user"></i>
        ${user.fullname || user.username}
      </span>
      <button class="logout-btn" id="logoutBtn">
        <i class="fa fa-right-from-bracket"></i> Logout
      </button>
    `;
    btnWrap.prepend(greeting);
    document.getElementById("logoutBtn").addEventListener("click", logout);

  } else {
    // Not logged in — clicking buttons goes to auth page
    if (loginBtn) {
      loginBtn.onclick = null;
      loginBtn.addEventListener("click", () => {
        window.location.href = "auth.html";
      });
    }
    if (registerBtn) {
      registerBtn.onclick = null;
      registerBtn.addEventListener("click", () => {
        window.location.href = "auth.html#register";
      });
    }
  }
})();
