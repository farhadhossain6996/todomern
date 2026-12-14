import React, { useState } from "react";
import TodoCards from "../components/HelperSection/TodoCards";

const Todo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const [inputs, setInputs] = useState({
    title: "",
    body: "",
  });

  const [todos, setTodos] = useState([]);

  // ইনপুট ফিল্ডের লেখা স্টেটে আপডেট করার ফাংশন
  const change = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  // Add বাটনে ক্লিক করলে নতুন Todo যোগ করার ফাংশন
  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputs.title.trim() && !inputs.body.trim()) return;

    const newTodo = {
      id: Date.now(),
      title: inputs.title.trim(),
      body: inputs.body.trim(),
    };

    setTodos([newTodo, ...todos]);
    setInputs({ title: "", body: "" });
    setIsExpanded(false);
  };

  // কার্ড ডিলিট করার ফাংশন
  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  return (
    <div className="container mx-auto max-w-2xl p-4">
      {/* Input Form */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-4 rounded-xl shadow-sm border border-gray-200"
      >
        <input
          type="text"
          name="title"
          value={inputs.title}
          onChange={change}
          onClick={() => setIsExpanded(true)}
          placeholder="TITLE"
          className="border border-gray-300 rounded-lg p-2.5 block w-full focus:outline-none focus:border-blue-500"
        />

        {isExpanded && (
          <textarea
            name="body"
            id="textarea"
            rows={3}
            value={inputs.body}
            onChange={change}
            placeholder="BODY"
            className="border border-gray-300 rounded-lg p-2.5 block w-full mt-2 focus:outline-none focus:border-blue-500"
          ></textarea>
        )}

        <button
          type="submit"
          className="block mx-auto px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 mt-3 cursor-pointer transition"
        >
          Add
        </button>
      </form>

      {/* TodoCards লিস্ট আকারে দেখানো */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {todos.map((item) => (
          <TodoCards
            key={item.id}
            id={item.id}
            title={item.title}
            body={item.body}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;