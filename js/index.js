// ^ Write your JavaScript code here
let dark = document.querySelector("#theme-toggle-button");
let html = document.querySelector("html");
dark.addEventListener("click", function () {
  html.classList.toggle("dark");
});

window.addEventListener("scroll", function () {
  var sections = document.querySelectorAll("section");
  var links = document.querySelectorAll("nav a");
  var current = "";

  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;

    if (pageYOffset >= sectionTop - 100) {
      current = sections[i].getAttribute("id");
    }
  }

  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");
    if (links[j].getAttribute("href") === "#" + current) {
      links[j].classList.add("active");
    }
  }
});

let settings = document.querySelector("#settings-toggle");
let sidebar = document.querySelector("#settings-sidebar");

settings.addEventListener("click", function () {
  sidebar.classList.toggle("translate-x-full");
  sidebar.classList.toggle("translate-x-0");
  settings.classList.toggle("settings-btn-open");
});

let close_settings = document.querySelector("#close-settings");
close_settings.addEventListener("click", function () {
  sidebar.classList.remove("translate-x-0");
  sidebar.classList.add("translate-x-full");
  settings.classList.remove("settings-btn-open");
});

let hero_img = document.querySelector("#hero-img");
hero_img.setAttribute("src", "imgs/hero-section-img-Dsy3Av-w.webp");

let img1 = document.querySelector("#img1");
img1.setAttribute("src", "imgs/portfolio-1-BqicZ04C.webp");

let img2 = document.querySelector("#img2");
img2.setAttribute("src", "imgs/portfolio-2-D0_acfF_.webp");

let img3 = document.querySelector("#img3");
img3.setAttribute("src", "imgs/portfolio-3-uJsBXCgl.webp");

let img4 = document.querySelector("#img4");
img4.setAttribute("src", "imgs/portfolio-4-Czusdp5K.webp");

let themes = [
  ["#6366f1", "#8b5cf6", "#a855f7"],
  ["#ec4899", "#fb923c", "#f97316"],
  ["#10b981", "#059669", "#34d399"],
  ["#3b82f6", "#06b6d4", "#22d3ee"],
  ["#ef4444", "#f43f5e", "#fb7185"],
  ["#f59e0b", "#ea580c", "#fbbf24"],
];

let root = document.documentElement;

function getColor(i) {
  if (!themes[i]) return;

  root.style.setProperty("--color-primary", themes[i][0]);
  root.style.setProperty("--color-secondary", themes[i][1]);
  root.style.setProperty("--color-accent", themes[i][2]);

  localStorage.setItem("theme", i);
}

let savedTheme = localStorage.getItem("theme");
if (savedTheme !== null) {
  getColor(savedTheme);
}

function filterPortfolio(filter) {
  var items = document.querySelectorAll(".portfolio-item");
  var buttons = document.querySelectorAll(".portfolio-filter");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
    buttons[i].setAttribute("aria-pressed", "false");
    if (buttons[i].dataset.filter === filter) {
      buttons[i].classList.add("active");
      buttons[i].setAttribute("aria-pressed", "true");
    }
  }

  for (var i = 0; i < items.length; i++) {
    if (filter === "all" || items[i].dataset.category === filter) {
      items[i].classList.remove("fade-out");
      items[i].classList.add("fade-in");
      items[i].style.display = "block";
    } else {
      items[i].classList.remove("fade-in");
      items[i].classList.add("fade-out");
      setTimeout(
        function (item) {
          item.style.display = "none";
        },
        300,
        items[i]
      );
    }
  }
}

var buttons = document.querySelectorAll(".portfolio-filter");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    filterPortfolio(this.dataset.filter);
  });
}

const filters = document.querySelectorAll(".portfolio-filter");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((btn) => {
      btn.classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      btn.classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300"
    );
    button.classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );
    button.setAttribute("aria-pressed", "true");
  });
});

function activatePortfolioFilters() {
  const filters = document.querySelectorAll(".portfolio-filter");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((btn) => {
        btn.classList.remove(
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white"
        );
        btn.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300"
        );
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
      button.classList.add(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      button.setAttribute("aria-pressed", "true");
    });
  });
}

activatePortfolioFilters();

function portfolioFilter() {
  var container = document.getElementById("portfolio-filters");
  var buttons = container.querySelectorAll(".portfolio-filter");

  container.addEventListener("click", function (e) {
    if (!e.target.classList.contains("portfolio-filter")) return;

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      buttons[i].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
      buttons[i].setAttribute("aria-pressed", "false");
    }

    e.target.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300"
    );
    e.target.classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );
    e.target.setAttribute("aria-pressed", "true");
  });
}

portfolioFilter();

let fonts = document.querySelectorAll(".fonts button");
for (let i = 0; i < fonts.length; i++) {
  fonts[i].addEventListener("click", function () {
    for (let k = 0; k < fonts.length; k++) {
      fonts[k].classList.remove("active");
    }

    fonts[i].classList.add("active");

    if (fonts[i].getAttribute("data-font") == "alexandria") {
      document.body.classList.add("font-alexandria");
      document.body.classList.remove("font-cairo");
      document.body.classList.remove("font-tajwal");
    } else if (fonts[i].getAttribute("data-font") == "tajawal") {
      document.body.classList.add("font-tajawal");
      document.body.classList.remove("font-alexandria");
      document.body.classList.remove("font-cairo");
    } else if (fonts[i].getAttribute("data-font") == "cairo") {
      document.body.classList.add("font-cairo");
      document.body.classList.remove("font-tajawal");
      document.body.classList.remove("font-alexandria");
    }
  });
}

let widthCard = document.querySelector(".testimonial-card").offsetWidth;
let width = 0;
document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    width++;
    if (width == 4) {
      width = 0;
    }
    slider();
  });

function slider() {
  document.getElementById(
    "testimonials-carousel"
  ).style.transform = `translateX(${widthCard * width}px)`;
}

document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    width--;
    if (width < 0) {
      width = 3;
    }
    slider();
  });

  let indecators = document.querySelectorAll(".carousel-indicator");
  for (let i = 0; i < indecators.length; i++) {
    indecators[i].addEventListener("click" , function(){
      width=i
      slider();
    })
  }