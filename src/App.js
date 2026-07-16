import { BrowserRouter, Routes, Route } from "react-router-dom";

import TodoList from "./Pages/TodoList";
import TodoDetails from "./Pages/TodoDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/todo" element={<TodoDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;