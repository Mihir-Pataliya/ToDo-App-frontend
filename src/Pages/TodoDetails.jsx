import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import API from "../services/api";

function TodoDetails() {
  const [todo, setTodo] = useState(null);

  const location = useLocation();

  const id = new URLSearchParams(location.search).get("id");

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const res = await API.get(`/todo/${id}`);
        setTodo(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTodo();
  }, [id]);

  if (!todo) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>Todo Details</h1>

      <h2>{todo.title}</h2>

      <p>
        <strong>Description:</strong> {todo.description}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {todo.completed ? "Completed" : "Pending"}
      </p>

      <p>
        <strong>Created:</strong> {todo.createdAt}
      </p>

      <p>
        <strong>Updated:</strong> {todo.updatedAt}
      </p>

      <Link to="/">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default TodoDetails;