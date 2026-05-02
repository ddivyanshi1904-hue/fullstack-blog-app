const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 CONNECT DATABASE
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// 🧱 SCHEMA
const PostSchema = new mongoose.Schema({
    title: String,
    content: String
});

const Post = mongoose.model("Post", PostSchema);

// ➕ ADD POST
app.post("/api/posts", async (req, res) => {
    const newPost = new Post(req.body);
    await newPost.save();
    res.json({ message: "Post added!" });
});

// 📄 GET POSTS
app.get("/api/posts", async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});