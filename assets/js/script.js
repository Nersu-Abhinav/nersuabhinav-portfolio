'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}


// Technical Knowledge category filter
const techFilterBtns = document.querySelectorAll("[data-tech-filter]");
const techBlocks = document.querySelectorAll("[data-tech-cat]");

techFilterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const filter = this.dataset.techFilter;
    techFilterBtns.forEach(function (b) { b.classList.remove("active"); });
    this.classList.add("active");

    techBlocks.forEach(function (block) {
      if (filter === "all" || block.dataset.techCat === filter) {
        block.classList.remove("hidden");
      } else {
        block.classList.add("hidden");
      }
    });
  });
});


// Project Case Study Modal
const PROJECT_CASE_STUDIES = {
  prepgenius: {
    status: "Live",
    statusClass: "live",
    category: "AI-Powered Interview Preparation Platform",
    title: "PrepGenius AI",
    problem: "Technical interview preparation is often generic and disconnected from a candidate's actual resume or target job description, lacking real-time multimodal feedback.",
    architecture: "Full-stack architecture pairing a React.js frontend with Node.js/Express.js and Python FastAPI services, backed by TiDB. Integrates WebRTC for interview recording, Face-api.js for face verification, speech APIs, NLP answer evaluation, and JWT + RBAC + OTP/MFA security.",
    features: [
      "AI-powered resume analysis",
      "Job-description-based interview generation",
      "NLP-based answer evaluation",
      "Adaptive interview flow",
      "WebRTC interview recording & speech APIs",
      "Face verification via Face-api.js",
      "Performance analytics & admin dashboard",
      "JWT auth, RBAC, OTP & MFA"
    ],
    tech: ["React.js", "Node.js", "Express.js", "FastAPI", "Python", "TiDB", "NLP", "WebRTC", "Face-api.js", "JWT"],
    live: "https://prep-genius-ai-pearl.vercel.app/",
    github: "https://github.com/Nersu-Abhinav/PrepGenius-AI"
  },
  cinematch: {
    status: "Live",
    statusClass: "live",
    category: "AI-Powered Movie Recommendation System",
    title: "CineMatch AI",
    problem: "Single-algorithm recommenders struggle with cold-start items or miss nuanced user taste across genres and plot descriptions.",
    architecture: "Python FastAPI backend trained on the MovieLens large-scale dataset, combining KNN, SVD collaborative filtering, and TF-IDF content similarity with TMDB API poster integration and caching.",
    features: [
      "MovieLens large-scale dataset integration",
      "KNN recommendation algorithm",
      "SVD collaborative filtering",
      "TF-IDF content-based similarity",
      "Genre similarity matching",
      "TMDB poster integration & caching"
    ],
    tech: ["Python", "FastAPI", "Scikit-learn", "Pandas", "NumPy", "KNN", "SVD", "TF-IDF", "TMDB API"],
    live: "https://nersu-abhinav.github.io/CineMatch-AI/",
    github: "https://github.com/Nersu-Abhinav/CineMatch-AI"
  },
  fitforge: {
    status: "Completed",
    statusClass: "completed",
    category: "Personal Fitness & Nutrition Application",
    title: "FitForge",
    problem: "Keeping track of daily workouts, nutrition, and hydration across separate tools makes consistency harder to maintain.",
    architecture: "React frontend connected to TiDB Cloud for persistent, structured tracking of workout routines, food logs, and daily water intake.",
    features: [
      "Workout & exercise tracking",
      "Daily food & nutrition logging",
      "Water intake monitoring",
      "TiDB Cloud persistent storage"
    ],
    tech: ["React", "TiDB Cloud", "Full-Stack Development"],
    github: "https://github.com/Nersu-Abhinav/FitForge"
  },
  trivault: {
    status: "Completed",
    statusClass: "completed",
    category: "Personal Finance & Expense Management",
    title: "TriVault",
    problem: "Managing shared or multi-participant expenses and personal budgets requires clear categorization and reliable transaction records.",
    architecture: "React-based personal finance application backed by TiDB Cloud, organizing expenses, multi-user columns, and financial summaries.",
    features: [
      "Structured expense tracking",
      "Multi-user / participant columns",
      "Financial summaries & records",
      "TiDB Cloud database persistence"
    ],
    tech: ["React", "TiDB Cloud", "Full-Stack Development"],
    github: "https://github.com/Nersu-Abhinav"
  },
  neuraltwin: {
    status: "In Development",
    statusClass: "dev",
    category: "Planned AI/ML Engineering Project",
    title: "NeuralTwin",
    problem: "An ambitious AI/ML project concept currently in the planning and design phase to explore advanced machine learning and intelligent systems.",
    architecture: "Architecture and implementation are currently in progress; verified features and repository links will be added once the working build is ready.",
    features: [
      "Concept & architecture in progress",
      "Focused on advanced AI/ML integration"
    ],
    tech: ["AI / ML", "In Development"],
    github: "https://github.com/Nersu-Abhinav"
  }
};

const caseModalContainer = document.querySelector("[data-case-modal-container]");
const caseOverlay = document.querySelector("[data-case-overlay]");
const caseModalCloseBtn = document.querySelector("[data-case-modal-close]");
const caseStatusEl = document.getElementById("case-modal-status");
const caseCategoryEl = document.getElementById("case-modal-category");
const caseTitleEl = document.getElementById("case-modal-title");
const caseProblemEl = document.getElementById("case-modal-problem");
const caseArchEl = document.getElementById("case-modal-architecture");
const caseFeaturesEl = document.getElementById("case-modal-features");
const caseTechEl = document.getElementById("case-modal-tech");
const caseActionsEl = document.getElementById("case-modal-actions");

const toggleCaseModal = function (open) {
  if (!caseModalContainer) return;
  caseModalContainer.classList.toggle("active", open);
  caseModalContainer.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
  document.documentElement.style.overflow = open ? "hidden" : "";
};

document.querySelectorAll("[data-project-key] a").forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const key = this.closest("[data-project-key]").dataset.projectKey;
    const data = PROJECT_CASE_STUDIES[key];
    if (!data) return;

    caseStatusEl.textContent = data.status;
    caseStatusEl.className = "case-status-badge " + data.statusClass;
    caseCategoryEl.textContent = data.category;
    caseTitleEl.textContent = data.title;
    caseProblemEl.textContent = data.problem;
    caseArchEl.textContent = data.architecture;
    caseFeaturesEl.innerHTML = data.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    caseTechEl.innerHTML = data.tech.map(function (t) { return "<span class=\"case-tech-pill\">" + t + "</span>"; }).join("");

    let actionsHtml = "";
    if (data.live) {
      actionsHtml += "<a href=\"" + data.live + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"case-action-btn primary\"><ion-icon name=\"open-outline\"></ion-icon><span>Live Demo</span></a>";
    }
    if (data.github) {
      actionsHtml += "<a href=\"" + data.github + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"case-action-btn secondary\"><ion-icon name=\"logo-github\"></ion-icon><span>GitHub</span></a>";
    }
    caseActionsEl.innerHTML = actionsHtml;

    toggleCaseModal(true);
  });
});

if (caseModalCloseBtn) caseModalCloseBtn.addEventListener("click", function () { toggleCaseModal(false); });
if (caseOverlay) caseOverlay.addEventListener("click", function () { toggleCaseModal(false); });
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && caseModalContainer && caseModalContainer.classList.contains("active")) {
    toggleCaseModal(false);
  }
});


// Interactive Service Card Spotlight
document.querySelectorAll(".service-item").forEach(function (card) {
  card.addEventListener("mousemove", function (e) {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
    card.style.setProperty("--my", (e.clientY - rect.top) + "px");
  });
});

// Interactive Engineering Approach Pipeline
const PIPELINE_INSIGHTS = {
  idea: "<strong>Idea:</strong> Identifying real-world friction points and defining a clear, practical product vision.",
  research: "<strong>Research:</strong> Evaluating algorithms, datasets, APIs, and system trade-offs before writing code.",
  architecture: "<strong>Architecture:</strong> Designing clean, modular frontend, backend, and database schemas.",
  design: "<strong>Design:</strong> Crafting intuitive, Apple-inspired minimal interfaces with responsive layouts.",
  development: "<strong>Development:</strong> Building full-stack features with Python, React, Node.js, FastAPI, and SQL/TiDB.",
  testing: "<strong>Testing:</strong> Validating edge cases, API reliability, and model evaluation metrics.",
  deployment: "<strong>Deployment:</strong> Shipping live, accessible applications with clean documentation on GitHub.",
  iteration: "<strong>Iteration:</strong> Refining performance, UX, and capabilities through continuous feedback."
};

const pipelineDetail = document.getElementById("pipeline-detail");
document.querySelectorAll("[data-pipeline] .pipeline-step").forEach(function (stepBtn) {
  stepBtn.addEventListener("click", function () {
    document.querySelectorAll("[data-pipeline] .pipeline-step").forEach(function (b) { b.classList.remove("active"); });
    this.classList.add("active");
    if (pipelineDetail && PIPELINE_INSIGHTS[this.dataset.step]) {
      pipelineDetail.innerHTML = PIPELINE_INSIGHTS[this.dataset.step];
    }
  });
});

// Quick Tab Jump Buttons
document.querySelectorAll("[data-jump-tab]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const target = this.dataset.jumpTab;
    document.querySelectorAll("[data-nav-link]").forEach(function (navBtn) {
      if (navBtn.innerText.trim().toLowerCase() === target) {
        navBtn.click();
      }
    });
  });
});





// Copy-Email Toast Notification
const copyEmailLink = document.querySelector("[data-copy-email]");
const toastEl = document.querySelector("[data-toast]");
let toastTimer;

if (copyEmailLink && toastEl) {
  copyEmailLink.addEventListener("click", function (e) {
    e.preventDefault();
    const email = this.dataset.copyEmail;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(function () {});
    }
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 3000);
  });
}

// Working Contact Form (FormSubmit AJAX -> abhinavnerusu@gmail.com)
const contactForm = document.querySelector("[data-form]");
const contactBtn = document.querySelector("[data-form-btn]");
const contactStatus = document.querySelector("[data-form-status]");

if (contactForm && contactBtn && contactStatus) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const btnText = contactBtn.querySelector("span");
    const originalText = btnText ? btnText.textContent : "Send Message";

    contactBtn.setAttribute("disabled", "");
    if (btnText) btnText.textContent = "Sending...";
    contactStatus.className = "form-status-banner";
    contactStatus.textContent = "";

    const controller = new AbortController();
    const timeoutId = setTimeout(function () { controller.abort(); }, 8000);

    const formData = new FormData(contactForm);
    const senderName = formData.get("fullname") || "";
    const senderEmail = formData.get("email") || "";
    const senderMsg = formData.get("message") || "";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "1f59d226-180d-4f70-a49c-d9963be5b676",
          subject: "New Portfolio Message from " + senderName,
          from_name: senderName,
          email: senderEmail,
          message: senderMsg
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message || "Request failed");

      contactStatus.className = "form-status-banner success";
      contactStatus.textContent = "Message sent! Thank you for reaching out—I'll get back to you soon.";
      contactForm.reset();
    } catch {
      clearTimeout(timeoutId);
      contactStatus.className = "form-status-banner error";
      contactStatus.textContent = "Could not send right now. Please email abhinavnerusu@gmail.com directly.";
    } finally {
      if (btnText) btnText.textContent = originalText;
      if (contactForm.checkValidity()) {
        contactBtn.removeAttribute("disabled");
      }
    }
  });
}





// Cinematic Preloader
const preloader = document.querySelector("[data-preloader]");
if (preloader) {
  window.addEventListener("load", function () {
    setTimeout(function () {
      preloader.classList.add("loaded");
    }, 4950);
  });
}


// Top Gold Scroll-Progress Bar
const scrollProgressBar = document.querySelector("[data-scroll-progress]");
if (scrollProgressBar) {
  window.addEventListener("scroll", function () {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = pct + "%";
  }, { passive: true });
}

// Shareable Deep Links (#about, #resume, #projects, #contact)
document.querySelectorAll("[data-nav-link]").forEach(function (navBtn) {
  navBtn.addEventListener("click", function () {
    const slug = this.innerText.trim().toLowerCase();
    if (history.replaceState) {
      history.replaceState(null, "", "#" + slug);
    }
  });
});

const initialHash = window.location.hash.replace("#", "").toLowerCase();
if (initialHash) {
  document.querySelectorAll("[data-nav-link]").forEach(function (navBtn) {
    if (navBtn.innerText.trim().toLowerCase() === initialHash) {
      navBtn.click();
    }
  });
}

// 3D Perspective Tilt on Project Cards
document.querySelectorAll(".project-item > a").forEach(function (card) {
  card.addEventListener("mousemove", function (e) {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = "perspective(800px) rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 6) + "deg) translateY(-3px)";
  });
  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
});





// Circular Gold-Ringed Avatar Favicon
(function () {
  const img = new Image();
  img.src = "./assets/images/nersu-abhinav.jpg";
  img.onload = function () {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.arc(32, 32, 30, 0, Math.PI * 2);
    ctx.fillStyle = "#121214";
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(32, 32, 27, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, 5, 5, 54, 54);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(32, 32, 29, 0, Math.PI * 2);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#FFCA28";
    ctx.stroke();

    const link = document.querySelector("link[rel='icon']") || document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = canvas.toDataURL("image/png");
    if (!link.parentNode) document.head.appendChild(link);
  };
})();



