const API_URL = "http://localhost:5000/api/posts";

// ADD POST
async function addPost() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
    });

    loadPosts();
}

// LOAD POSTS
async function loadPosts() {
    const res = await fetch(API_URL);
    const posts = await res.json();

    const list = document.getElementById("posts");
    list.innerHTML = "";

    posts.forEach(post => {
        const li = document.createElement("li");
        li.innerText = post.title + " - " + post.content;
        list.appendChild(li);
    });
}

// LOAD ON START
loadPosts();