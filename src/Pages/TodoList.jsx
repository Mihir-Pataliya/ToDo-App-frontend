import { useEffect, useState } from "react";
import API from "../services/api";
import TodoForm from "../components/TodoForm";
import TodoCard from "../components/TodoCard";
import "../App.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await API.get("/gettodo");
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add & Update Todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      if (editId) {
        await API.put(`/todos/${editId}`, {
          title,
          description,
        });

        setEditId(null);
      } else {
        await API.post("/todo", {
          title,
          description,
        });
      }

      setTitle("");
      setDescription("");

      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todel/${id}`);
      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Todo
  const editTodo = (todo) => {
    setTitle(todo.title);
    setDescription(todo.description);
    setEditId(todo._id);
  };

  return (
    <div className="container">
      <h1 className="title">Todo App</h1>

      <TodoForm
        title={title}
        description={description}
        setTitle={setTitle}
        setDescription={setDescription}
        addTodo={addTodo}
        editId={editId}
      />

      {todos.length === 0 ? (
        <h2 style={{ textAlign: "center", marginTop: "30px" }}>
          No Todos Found
        </h2>
      ) : (
        todos.map((todo) => (
          <TodoCard
            key={todo._id}
            todo={todo}
            editTodo={editTodo}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;