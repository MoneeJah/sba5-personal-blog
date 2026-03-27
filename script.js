// DOM Elements
const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");
const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");
const postsList = document.getElementById("postsList");
const darkModeToggle = document.getElementById("darkModeToggle");
const searchInput = document.getElementById("searchInput");

// Load posts from localStorage
let posts = JSON.parse(localStorage.getItem("blogPosts") || "[]");

// Saving to localStorage
function saveToLocalStorage() {
  localStorage.setItem("blogPosts", JSON.stringify(posts));
}

// Rendering posts
function renderPosts(postArray = posts) {
  if (postArray.length === 0) {
    postsList.innerHTML = "<p style='text-align:center; color:#555;'>No posts found.</p>";
    return;
  }

  postsList.innerHTML = postArray.map(post => `
    <div class="post" data-id="${post.id}">
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <small>${post.date}</small><br>
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </div>
  `).join('');
}

// Form validation
function validateForm() {
  let valid = true;
  if (!postTitle.value.trim()) {
    titleError.textContent = "Title is required.";
    valid = false;
  } else {
    titleError.textContent = "";
  }
  if (!postContent.value.trim()) {
    contentError.textContent = "Content is required.";
    valid = false;
  } else {
    contentError.textContent = "";
  }
  return valid;
}

// Initial render
renderPosts();

// Form submissions
postForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!validateForm()) return;

  const newPost = {
    id: 'post-' + Date.now(),
    title: postTitle.value.trim(),
    content: postContent.value.trim(),
    date: new Date().toLocaleString()
  };

  posts.push(newPost);
  saveToLocalStorage();
  renderPosts();
  postForm.reset();
});

// Edit/Delete posts
postsList.addEventListener("click", e => {
  const postDiv = e.target.closest(".post");
  if (!postDiv) return;
  const id = postDiv.dataset.id;

  // Deletion
  if (e.target.classList.contains("delete")) {
    posts = posts.filter(post => post.id !== id);
    saveToLocalStorage();
    renderPosts();
  }

  // Editing
  if (e.target.classList.contains("edit")) {
    const post = posts.find(p => p.id === id);
    postTitle.value = post.title;
    postContent.value = post.content;
    posts = posts.filter(p => p.id !== id);
    saveToLocalStorage();
    renderPosts();
    postTitle.focus();
  }
});

// Dark Mode Toggle
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkModeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Live Search
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(query) || post.content.toLowerCase().includes(query)
  );
  renderPosts(filteredPosts);
});