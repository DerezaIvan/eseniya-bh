(function () {
  "use strict";

  
  var PARTY_DATE = new Date(2026, 6, 26, 15, 0, 0);

  var PHOTOS = [
    { src: "assets/img/1.jpg",  width: 1280, height: 960,  alt: "Новорождённая Есения в роддоме", caption: "Первые дни" },
    { src: "assets/img/2.jpg",  width: 960,  height: 1280, alt: "Младенец Есения крупным планом", caption: "Любопытные глазки" },
    { src: "assets/img/4.jpg",  width: 960,  height: 1280, alt: "Есения в платье с воздушным шаром", caption: "Маленькая принцесса" },
    { src: "assets/img/5.jpg",  width: 960,  height: 1280, alt: "Есения у новогодней ёлки", caption: "Новогоднее чудо" },
    { src: "assets/img/6.jpg",  width: 960,  height: 1280, alt: "Есения в панамке гуляет в парке", caption: "Прогулки в парке" },
    { src: "assets/img/7.jpg",  width: 960,  height: 1280, alt: "Есения ест йогурт", caption: "Сладкий момент" },
    { src: "assets/img/9.jpg",  width: 960,  height: 1280, alt: "Есения на площадке с мячом", caption: "Маленькая спортсменка" },
    { src: "assets/img/10.jpg", width: 960,  height: 1280, alt: "Смеющаяся Есения в розовой футболке", caption: "Маленькая радость" },
    { src: "assets/img/11.jpg", width: 960,  height: 1280, alt: "Есения в персиковом платье", caption: "Настоящая леди" }
  ];

  
  var header = document.getElementById("header");
  function onScrollHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.classList.contains("nav__link")) {
      nav.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  
  var cdDays = document.getElementById("cd-days");
  var cdHours = document.getElementById("cd-hours");
  var cdMins = document.getElementById("cd-mins");
  var cdSecs = document.getElementById("cd-secs");

  function plural(n, one, few, many) {
    var m = Math.abs(n) % 100, d = m % 10;
    if (m > 10 && m < 20) return many;
    if (d > 1 && d < 5) return few;
    if (d === 1) return one;
    return many;
  }

  function tickCountdown() {
    var diff = PARTY_DATE.getTime() - Date.now();
    if (diff <= 0) {
      document.querySelector(".countdown__label").textContent = "Сегодня праздник! Ура!";
      cdDays.textContent = "0"; cdHours.textContent = "0";
      cdMins.textContent = "0"; cdSecs.textContent = "0";
      return;
    }
    var s = Math.floor(diff / 1000);
    var days = Math.floor(s / 86400);
    var hours = Math.floor((s % 86400) / 3600);
    var mins = Math.floor((s % 3600) / 60);
    var secs = s % 60;
    cdDays.textContent = days;
    cdHours.textContent = String(hours).padStart(2, "0");
    cdMins.textContent = String(mins).padStart(2, "0");
    cdSecs.textContent = String(secs).padStart(2, "0");
    var units = document.querySelectorAll(".countdown__unit");
    units[0].textContent = plural(days, "день", "дня", "дней");
    units[1].textContent = plural(hours, "час", "часа", "часов");
    units[2].textContent = plural(mins, "минута", "минуты", "минут");
    units[3].textContent = plural(secs, "секунда", "секунды", "секунд");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  
  var track = document.getElementById("carousel-track");
  var dotsWrap = document.getElementById("carousel-dots");
  var prevBtn = document.getElementById("carousel-prev");
  var nextBtn = document.getElementById("carousel-next");
  var index = 0;

  PHOTOS.forEach(function (photo, i) {
    var slide = document.createElement("figure");
    slide.className = "carousel__slide";

    var img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = i < 3 ? "eager" : "lazy";
    img.width = photo.width;
    img.height = photo.height;

    var caption = document.createElement("figcaption");
    caption.className = "carousel__caption";
    caption.textContent = photo.caption;

    slide.appendChild(img);
    slide.appendChild(caption);
    track.appendChild(slide);
  });

  var dots = [];

  function slidesPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function maxIndex() {
    return Math.max(0, PHOTOS.length - slidesPerView());
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    dots = [];
    var count = maxIndex() + 1;
    for (var i = 0; i < count; i++) {
      var dot = document.createElement("button");
      dot.className = "carousel__dot";
      dot.setAttribute("aria-label", "Слайд " + (i + 1));
      (function (pos) {
        dot.addEventListener("click", function () { goTo(pos); });
      })(i);
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }
  }

  function goTo(i) {
    index = Math.min(Math.max(i, 0), maxIndex());
    var slide = track.querySelector(".carousel__slide");
    var gap = 16;
    var offset = index * (slide.getBoundingClientRect().width + gap);
    track.style.transform = "translateX(" + (-offset) + "px)";
    dots.forEach(function (d, di) {
      d.classList.toggle("is-active", di === index);
    });
  }

  prevBtn.addEventListener("click", function () {
    goTo(index - 1 < 0 ? maxIndex() : index - 1);
  });
  nextBtn.addEventListener("click", function () {
    goTo(index + 1 > maxIndex() ? 0 : index + 1);
  });

  var touchX = null;
  track.addEventListener("touchstart", function (e) {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextBtn.click(); else prevBtn.click();
    }
    touchX = null;
  }, { passive: true });

  window.addEventListener("resize", function () { buildDots(); goTo(index); });
  buildDots();
  goTo(0);

  var autoplay = setInterval(function () { nextBtn.click(); }, 6000);
  var carousel = document.getElementById("carousel");
  carousel.addEventListener("mouseenter", function () { clearInterval(autoplay); });
  carousel.addEventListener("mouseleave", function () {
    clearInterval(autoplay);
    autoplay = setInterval(function () { nextBtn.click(); }, 6000);
  });
})();
