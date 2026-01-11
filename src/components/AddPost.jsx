import { useState } from "react";

export default function AddPost({ handleAddPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const token = localStorage.getItem("token");

  const handleTitle = (e) => {
    setTitle(e.target.value);
  };

  const handleContent = (e) => {
    setContent(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      handleAddPost();
    }
  };
  return (
    <form>
      <label htmlFor="title">Title</label>
      <input type="text" value={title} onChange={handleTitle} />
      <label htmlFor="content">Content</label>
      <input type="text" value={content} onChange={handleContent} />
      <button type="submit" onClick={handleSubmit}>
        Submit
      </button>
    </form>
  );
}
