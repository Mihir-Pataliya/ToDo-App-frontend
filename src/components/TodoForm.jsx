import "../App.css";

function TodoForm({
  title,
  description,
  setTitle,
  setDescription,
  addTodo,
  editId,
}) {
  return (
    <form className="todo-form" onSubmit={addTodo}>
      <input
        type="text"
        placeholder="Enter Todo Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        rows="4"
        placeholder="Enter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="add-btn" type="submit">
        {editId ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
}

export default TodoForm;