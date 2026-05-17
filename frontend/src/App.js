import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [blogs, setBlogs] = useState([]);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');

  const [editId, setEditId] = useState(null);

  const API = 'http://localhost:5000/blogs';

  const fetchBlogs = async () => {

    const res = await axios.get(API);

    setBlogs(res.data);

  };

  useEffect(() => {
    fetchBlogs();
  }, []);


  // SAVE BLOG
  const saveBlog = async () => {

    if(!title || !content || !author) {
      alert('All fields required');
      return;
    }

    const blogData = {
      title,
      content,
      author
    };

    // UPDATE
    if(editId) {

      await axios.put(`${API}/${editId}`, blogData);

      setEditId(null);

    }

    // CREATE
    else {

      await axios.post(API, blogData);

    }

    setTitle('');
    setContent('');
    setAuthor('');

    fetchBlogs();

  };


  // DELETE BLOG
  const deleteBlog = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchBlogs();

  };


  // EDIT BLOG
  const editBlog = (blog) => {

    setTitle(blog.title);
    setContent(blog.content);
    setAuthor(blog.author);

    setEditId(blog._id);

  };


  return (

    <div>

      <div className='navbar'>

        <h1>TechBlog</h1>

        <div className='nav-links'>

          <span>Home</span>
          <span>Articles</span>
          <span>Trending</span>

        </div>

      </div>


      <div className='hero'>

        <h2>Latest Technology Articles</h2>

        <p>Read trending blogs from developers worldwide</p>

      </div>


      <div className='blog-form'>

        <h2>Create Blog</h2>

        <input
          type='text'
          placeholder='Blog Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder='Blog Content'
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          type='text'
          placeholder='Author Name'
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button onClick={saveBlog}>

          {
            editId
            ? 'Update Blog'
            : 'Publish Blog'
          }

        </button>

      </div>


      <div className='blogs-container'>

        {
          blogs.map(blog => (

            <div className='blog-card' key={blog._id}>

              <img
                src={blog.image}
                alt='blog'
              />

              <div className='blog-content'>

                <h2>{blog.title}</h2>

                <p className='author'>
                  By {blog.author}
                </p>

                <p>
                  {
                    blog.content.substring(0, 150)
                  }...
                </p>

                <div className='buttons'>

                  <button
                    onClick={() => editBlog(blog)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteBlog(blog._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default App;