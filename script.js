const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const savedTheme = localStorage.getItem("riona-theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "Light";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Light" : "Dark";
  localStorage.setItem("riona-theme", isDark ? "dark" : "light");
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const typingText = document.getElementById("typingText");
const words = ["Frontend Developer", "Creative Coder", "UI Enthusiast"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeLoop, 95);
    return;
  }

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    setTimeout(typeLoop, 1300);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 45);
    return;
  }

  deleting = false;
  wordIndex = (wordIndex + 1) % words.length;
  setTimeout(typeLoop, 250);
}

typeLoop();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const bar = card.querySelector(".bar i");
        bar.style.width = `${card.dataset.level}%`;
        skillObserver.unobserve(card);
      }
    });
  },
  { threshold: 0.35 }
);

document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let taskFilter = "all";
let tasks = JSON.parse(localStorage.getItem("riona-tasks")) || [];

function createTaskId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}

function saveTasks() {
  localStorage.setItem("riona-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = tasks.filter((task) => {
    if (taskFilter === "active") return !task.completed;
    if (taskFilter === "completed") return task.completed;
    return true;
  });

  if (!visibleTasks.length) {
    taskList.innerHTML = `<li class="task-item"><span></span><span>No tasks here yet. Add one above.</span><span></span></li>`;
    return;
  }

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    item.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} aria-label="Complete task">
      <span>${task.text}</span>
      <button type="button" aria-label="Delete task">Delete</button>
    `;

    item.querySelector("input").addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    item.querySelector("button").addEventListener("click", () => {
      tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(item);
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  tasks.unshift({
    id: createTaskId(),
    text,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    taskFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();

const products = [
  {
    name: "Pastel Dashboard",
    category: "template",
    rating: 4.9,
    price: 1900,
    description: "A soft analytics dashboard layout for study and planning apps."
  },
  {
    name: "CodeQuest Pack",
    category: "tool",
    rating: 4.7,
    price: 1200,
    description: "Question cards, score widgets, and quiz states for learning apps."
  },
  {
    name: "Glass UI Starter",
    category: "kit",
    rating: 4.8,
    price: 1500,
    description: "Reusable glassmorphism cards, buttons, forms, and navigation styles."
  },
  {
    name: "Portfolio Blocks",
    category: "template",
    rating: 4.6,
    price: 1000,
    description: "Responsive sections for hero, projects, skills, and contact pages."
  },
  {
    name: "Planner Components",
    category: "tool",
    rating: 4.5,
    price: 800,
    description: "Minimal task list, filters, progress, and LocalStorage helpers."
  },
  {
    name: "Soft Tech Icons",
    category: "kit",
    rating: 4.4,
    price: 600,
    description: "Simple icon tiles and accents for blue-black interface themes."
  }
];

const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

function renderProducts() {
  const searchTerm = productSearch.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const sortBy = sortSelect.value;

  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  filteredProducts.sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "price") return a.price - b.price;
    return a.name.localeCompare(b.name);
  });

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card reveal visible">
          <div class="product-icon">${product.name.charAt(0)}</div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span>${product.category.toUpperCase()}</span>
            <span>Rating ${product.rating} | Rs. ${product.price}</span>
          </div>
        </article>
      `
    )
    .join("");
}

[productSearch, categoryFilter, sortSelect].forEach((control) => {
  control.addEventListener("input", renderProducts);
});

renderProducts();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function setError(input, message) {
  input.parentElement.querySelector(".error").textContent = message;
}

function clearErrors() {
  contactForm.querySelectorAll(".error").forEach((error) => {
    error.textContent = "";
  });

  formStatus.textContent = "";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (name.value.trim().length < 2) {
    setError(name, "Please enter at least 2 characters.");
    isValid = false;
  }

  if (!emailPattern.test(email.value.trim())) {
    setError(email, "Please enter a valid email address.");
    isValid = false;
  }

  if (message.value.trim().length < 10) {
    setError(message, "Please write a message with at least 10 characters.");
    isValid = false;
  }

  if (!isValid) return;

  formStatus.textContent = "Thank you! Your message has been checked successfully.";
  contactForm.reset();
});
