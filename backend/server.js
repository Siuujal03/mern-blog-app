const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const Blog = require('./models/Blog');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));


// GET BLOGS
app.get('/blogs', async (req, res) => {

  const blogs = await Blog.find().sort({ createdAt: -1 });

  res.json(blogs);

});


// ADD BLOG
app.post('/blogs', async (req, res) => {

  const image =
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643';

  const blog = new Blog({

    title: req.body.title,
    content: req.body.content,
    author: req.body.author,
    image

  });

  await blog.save();

  res.json(blog);

});


// UPDATE BLOG
app.put('/blogs/:id', async (req, res) => {

  const updatedBlog = await Blog.findByIdAndUpdate(

    req.params.id,

    {
      title: req.body.title,
      content: req.body.content,
      author: req.body.author
    },

    { new: true }

  );

  res.json(updatedBlog);

});


// DELETE BLOG
app.delete('/blogs/:id', async (req, res) => {

  await Blog.findByIdAndDelete(req.params.id);

  res.json({
    message: 'Blog Deleted'
  });

});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});