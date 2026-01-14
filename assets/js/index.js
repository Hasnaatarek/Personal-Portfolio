var allLinks = document.querySelectorAll("nav a");
var allSections = document.querySelectorAll("section");
console.log(allLinks);
window.addEventListener("scroll", scrollSpy);

function scrollSpy() {
  for (let i = 0; i < allSections.length; i++) {
    console.log("scrollY", scrollY);
    if (scrollY >= allSections[i].offsetTop) {
      console.log("Top", allSections[i].offsetTop);
      currentId = allSections[i].getAttribute("id");
    }
    for (let x = 0; x < allLinks.length; x++) {
      if (allLinks[x].getAttribute("href") == `#${currentId}`) {
        allLinks[x].classList.add("active");
      } else {
        allLinks[x].classList.remove("active");
      }
    }
  }
}

scrollSpy();

var modeBtn = document.getElementById("theme-toggle-button");

modeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  if (localStorage.getItem("mode") == "dark") {
    localStorage.setItem("mode", "light");
  } else {
    localStorage.setItem("mode", "dark");
  }
});

if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.documentElement.classList.add("dark");
  } else document.documentElement.classList.remove("dark");
} else {
  localStorage.setItem("mode", "dark");
}
document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    this.classList.toggle("show");
  });

document
  .getElementById("close-settings")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.toggle("show");
  });
var fontsBtn = document.querySelectorAll("[data-font]");
for (let i = 0; i < fontsBtn.length; i++) {
  fontsBtn[i].addEventListener("click", () => {
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");
    for (let x = 0; x < fontsBtn.length; x++) {
      fontsBtn[x].classList.remove("active");
    }

    fontsBtn[i].classList.add("active");
    document.body.classList.add(
      `font-${fontsBtn[i].getAttribute("data-font")}`
    );
    localStorage.setItem("font", fontsBtn[i].getAttribute("data-font"));
  });
}
var colorsGrid = document.getElementById("theme-colors-grid");

let themes = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  {
    name: "Pink Orange",
    primary: "#e90f7c",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];

themes.forEach((color) => {
  let btn = document.createElement("button");

  btn.className = "w-10 h-10 rounded-full border-2 border-white";
  btn.style.backgroundColor = color.primary;
  colorsGrid.appendChild(btn);

  btn.addEventListener("click", () => {
    setColors(color);
    localStorage.setItem("themes", JSON.stringify(color));
  });
});
if (localStorage.getItem("themes")) {
  var crrentColor = JSON.parse(localStorage.getItem("themes"));
  setColors(crrentColor);
}
function setColors(color) {
  document.documentElement.style.setProperty("--color-primary", color.primary);
  document.documentElement.style.setProperty(
    "--color-secondary",
    color.secondary
  );
  document.documentElement.style.setProperty("--color-accent", color.accent);
}

var allTabs = document.querySelectorAll("#portfolio-filters button");
var allCards = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < allTabs.length; i++) {
  allTabs[i].addEventListener("click", () => {
    var filter = allTabs[i].getAttribute("data-filter");
    for (let x = 0; x < allTabs.length; x++) {
      allTabs[x].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
    }
    allTabs[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white"
    );
    for (let i = 0; i < allCards.length; i++) {
      allCards[i].style.transition = "opacity 0.3s, transform 0.3s";
      allCards[i].style.transform = "scale(.4)";
      allCards[i].style.opacity = "0";
      setTimeout(() => {
        allCards[i].style.display = "none";
      }, 400);
      var category = allCards[i].getAttribute("data-category");
      if (filter == category || filter == "all") {
        setTimeout(() => {
          allCards[i].style.display = "block";
          setTimeout(() => {
            allCards[i].style.transition = "opacity 0.3s, transform 0.3s";
            allCards[i].style.transform = "scale(1)";
            allCards[i].style.opacity = "1";
          }, 100);
        }, 400);
      }
    }
  });
}

var cardWidth = document.querySelector(".testimonial-card").offsetWidth;
var index = 0;
document.getElementById("next-testimonial").addEventListener("click", () => {
  index++;
  if (index == 4) {
    index = 0;
  }
  update();
});
document.getElementById("prev-testimonial").addEventListener("click", () => {
  index--;
  if (index < 0) {
    index = 3;
  }
  update();
});
const indicators = document.querySelectorAll(".carousel-indicator");
indicators.forEach((indicator, i) => {
  indicator.addEventListener("click", () => {
    index = i;
    update();
  });
});

function update() {
  document.getElementById(
    "testimonials-carousel"
  ).style.transform = `translateX(${cardWidth * index}px)`;
  indicators.forEach((el) => {
    el.classList.remove("bg-white", "scale-125");
    el.classList.add("bg-slate-400", "dark:bg-slate-600");
  });

  indicators[index].classList.remove("bg-slate-400", "dark:bg-slate-600");
  indicators[index].classList.add("bg-white", "scale-125");
}
