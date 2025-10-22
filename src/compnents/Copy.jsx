import React, { useReducer, useState } from "react";


const initialState = [];

const reducer = (state, action) => {
  switch (action.type) {
    case "addNotes":
      if (!action.payload.trim()) return state;
      return [...state, { name: action.payload, completed: false }];

    case "deleteNotes":
      return state.filter((_, i) => i !== action.index);

    case "markCompleted":
      return state.map((item, i) =>
        i === action.index ? { ...item, completed: !item.completed } : item
      );

    case "active":
      return action.allNotes.filter((item) => !item.completed);

    case "completed":
      return action.allNotes.filter((item) => item.completed);

    case "all":
      return action.allNotes;

    default:
      return state;
  }
};

const Copy = () => {


  const [allNotes, setAllNotes] = useState([]); // master list
  const [notes, dispatch] = useReducer(reducer, initialState);
  const [inputState, setInputState] = useState("");
  const [activeButton, setActiveButton] = useState("all");

  // Add new note
  const handleAdd = () => {
    if (!inputState.trim()) return;
    const updated = [...allNotes, { name: inputState, completed: false }];
    setAllNotes(updated);
    dispatch({ type: "addNotes", payload: inputState });
    setInputState("");
  };

  // Delete note
  const deleteNotes = (index) => {
    const filtered = allNotes.filter((_, i) => i !== index);
    setAllNotes(filtered);
    dispatch({ type: "all", allNotes: filtered });
  };

  // Filters
  const showAll = () => {
    dispatch({ type: "all", allNotes });
    setActiveButton("all");
  };
  const showActive = () => {
    dispatch({ type: "active", allNotes });
    setActiveButton("active");
  };
  const showCompleted = () => {
    dispatch({ type: "completed", allNotes });
    setActiveButton("completed");
  };

  return (
    <div className="bg-blue-200 h-screen w-full">
      <div className="bg-white p-15 m-auto my-8 rounded-2xl shadow-xl max-w-[800px] mx-auto">
        <div>
          <h1 className="text-6xl font-semibold mb-10">My React To-Do List</h1>

          {/* FILTER BUTTONS */}
          <div className="flex gap-4 mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
            <button
              onClick={showAll}
              className={`text-2xl px-12 py-2 rounded-xl ${
                activeButton === "all"
                  ? "bg-[#3177d6] text-white"
                  : "bg-white border-2 border-[#cdd2d688] text-black"
              }`}
            >
              All
            </button>
            <button
              onClick={showActive}
              className={`text-2xl px-12 py-2 rounded-xl ${
                activeButton === "active"
                  ? "bg-[#3177d6] text-white"
                  : "bg-white border-2 border-[#cdd2d688] text-black"
              }`}
            >
              Active
            </button>
            <button
              onClick={showCompleted}
              className={`text-2xl px-6 py-2 rounded-xl ${
                activeButton === "completed"
                  ? "bg-[#3177d6] text-white"
                  : "bg-white border-2 border-[#cdd2d688] text-black"
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* INPUT */}
        <div className="flex justify-between items-center mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
          <input
            onChange={(e) => setInputState(e.target.value)}
            className="rounded-xl h-16 w-9/12 text-xl px-4 font-semibold border-3 border-[#3177d6]"
            type="text"
            placeholder="What needs to be done?"
            value={inputState}
          />
          <button
            onClick={handleAdd}
            className="rounded-xl h-16 text-xl px-5 font-semibold border-3 bg-[#3177d6] text-white"
          >
            Add To-Do
          </button>
        </div>

        {/* LIST ITEMS */}
        {notes.map((item, index) => (
          <div key={index} className="flex items-center gap-2 relative mb-4">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => {
                const updated = allNotes.map((note, i) =>
                  i === index
                    ? { ...note, completed: !note.completed }
                    : note
                );
                setAllNotes(updated);
                dispatch({ type: "markCompleted", index });
              }}
              className="h-6 w-6"
            />
            <input
              type="text"
              readOnly
              value={item.name}
              className={`w-9/12 px-5 text-2xl ${
                item.completed ? "line-through text-gray-400" : "text-black"
              }`}
            />
            <button
              onClick={() => dispatch({type:'deleteNotes'})}
              className="absolute right-0 h-10 w-10"
            >
              <img src="/close-circle-fill.svg" alt="delete-button" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );


}

export default Copy