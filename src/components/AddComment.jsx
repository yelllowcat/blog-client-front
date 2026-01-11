import { useState } from "react";

const AddComment = ({ authorId, postId, handleData }) => {
  const [content, setContent] = useState("");
  const token = localStorage.getItem("token");
  const [isAddingComment, setIsAddingComment] = useState(false);

  const handleAddComment = () => {
    setIsAddingComment(!isAddingComment);
  };

  const handleContent = (e) => {
    setContent(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content, postId, authorId }),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const newComment = await response.json();
      handleData((prevPosts) => {
        return prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              comments: post.comments
                ? [...post.comments, newComment]
                : [newComment],
            };
          }
          return post;
        });
      });
    } catch (error) {
      console.log(error);
    } finally {
      handleAddComment();
    }
  };

  return (
    <>
      {isAddingComment ? (
        <form>
          <label htmlFor="content">Content</label>
          <input
            type="text"
            value={content}
            onChange={handleContent}
            autoFocus
          />
          <button onClick={handleSubmit}>Submit</button>
        </form>
      ) : (
        <button onClick={handleAddComment}>Add Comment</button>
      )}
    </>
  );
};

export default AddComment;
