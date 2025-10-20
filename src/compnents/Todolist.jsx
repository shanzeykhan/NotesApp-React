import React, { useRef } from "react";
import { useReducer } from "react";
import { useState } from "react";

const Todolist = () => {
  const [notes, setnotes] = useState([
    {
      name: "",
      completed: false,
    },
  ]);
  const [inputState, setInputState] = useState("");
  const [isCompleted, setisCompleted] = useState(false);
  const [activeButton, setactiveButton] = useState("all")


  console.log({ notes });

  const completedButton = () => {
    setisCompleted(true);
  };

  // const addNotes = () => {
  //   const newNotes = [...notes, { name: inputState, completed: false }];
  //   setnotes(newNotes);
  //   setInputState("");
  //   console.log(newNotes);
  // };

  const deleteNotes = (i) => {
    const filteredNotes = notes.filter((item, index) => index !== i);
    setnotes(filteredNotes);
  };

  const initialstate = {};

  const reducer = (state, action) => {
    const unfiltered = notes;
    switch (action.type) {
      case "all":
        return;
      case "active":
        const abc = unfiltered.filter((item) => !item.completed);
        return setnotes(abc);
      case "completed":
        const abc2 = notes.filter((item) => item.completed);

        return setnotes(abc2);

      case "addNotes":
        const newNotes = [...notes, { name: inputState, completed: false }];
        setnotes(newNotes);
        return setInputState("");

      case "markCompleted":
        // const completedTask = [...notes, {completed: true}];
        // setnotes(newNotes);
        // return setInputState("");
       return state.map((item, i) =>
        i === action.index ? { ...item, completed: !item.completed } : item
      );

      // case "deleteNotes":
      //    const deleteNotes = (i) => {
      //    const filteredNotes = notes.filter((item, index) => index !== i);
      //    return setnotes(filteredNotes);}

      default:
        break;
    }
  };
  const [state, dispatch] = useReducer(reducer, initialstate);

  return (
    <div className="bg-blue-200 h-screen w-full">
      <div className="bg-white p-15 m-auto my-8 rounded-2xl shadow-xl max-w-[800px] mx-auto">
        <div className="">
          <h1 className="text-6xl font-semibold mb-10">My React To-Do List</h1>
          <div className="flex gap-4 mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
            <button
            style={setactiveButton=={}}
              onClick={() => dispatch({ type: "all" })}
              
              className="text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
            >
              All
            </button>
            <button
              onClick={() => dispatch({ type: "active" })}
              className="text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
            >
              Active
            </button>
            <button
              onClick={() => dispatch({ type: "completed" })}
              className="text-2xl text-black px-6 py-2 rounded-xl"
            >
              Completed
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
          <input
            onChange={(e) => {
              setInputState(e.target.value);
            }}
            className="rounded-xl h-15 w-9/12 text-xl px-4 font-semibold border-3 border-[#3177d6]"
            type="text"
            placeholder="What needs to done?"
            value={inputState}
            name="notes"
          />
          <button
            // onClick={()=>addNotes}
            onClick={() =>
              dispatch({ type: "addNotes", payload: "inputState" })
            }
            className="rounded-xl h-16 text-xl px-5 font-semibold border-3 bg-[#3177d6] text-white"
          >
            Add To-Do
          </button>
        </div>

        {notes.map((item, index) => (
          <div key={index} className="flex items-center gap-2 relative">
            <input
              onClick={() => dispatch({ type: "markCompleted" })}
              type="checkBox"
              name="checked"
              className="h-6 w-6"
            />
            <input
              onChange={() => {}}
              type="text"
              value={item.name}
              className="w-9/12 px-5 text-3xl text-black"
            />
            <button
              onClick={(e) => {
                deleteNotes(index);
              }}
              // onClick={() => dispatch({ type: "deleteNotes" })}

              className=" absolute right-0 h-10 w-10"
            >
              <img src="./close-circle-fill.svg" alt="delete-button" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todolist;
