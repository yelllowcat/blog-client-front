import { useEffect, useState } from "react";
import AddPost from "./AddPost";
import AddComment from "./AddComment";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAddingPost, setIsAddingPost] = useState(false);
  const token = localStorage.getItem("token");

  const handleAddPost = () => {
    setIsAddingPost(!isAddingPost);
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        localStorage.removeItem("token");
        window.location.href = "/";
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/posts", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setData(null);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  const published = data.filter((post) => post.published);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <>
      <div>
        <h1>List of Posts</h1>
        {isAddingPost ? (
          <AddPost handleAddPost={handleAddPost}></AddPost>
        ) : (
          <button onClick={handleAddPost}>Add Post</button>
        )}
      </div>
      <ul>
        {published &&
          published.map((post) => (
            <li key={post.id}>
              <h2>author: {post.author.name}</h2>
              <h2>{post.title}</h2>
              <span>{post.content}</span>
              {post.comments && post.comments.length > 0 && <h3>Comments:</h3>}
              {post.comments &&
                post.comments.map((comment) => (
                  <>
                    <p>author: {comment.author.name}</p>
                    <p key={comment.id}>{comment.content}</p>
                  </>
                ))}
              <AddComment
                postId={post.id}
                authorId={post.authorId}
                handleData={setData}
              ></AddComment>
            </li>
          ))}
      </ul>
      <button onClick={handleLogout}>Log Out</button>
    </>
  );
}

export default App;
