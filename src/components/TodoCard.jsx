import { Link } from "react-router-dom";
import "../App.css";

function TodoCard({ todo, editTodo, deleteTodo }) {
  return (
    <div className="todo-card">
      <h3>{todo.title}</h3>

      <p>{todo.description}</p>

      <p className="status">
        Status: {todo.completed ? "✅ Completed" : "⏳ Pending"}
      </p>

      <div className="button-group">
        <Link to={`/todo?id=${todo._id}`}>
          <button className="view-btn">View</button>
        </Link>

        <button
          className="edit-btn"
          onClick={() => editTodo(todo)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoCard;