import React, { useRef } from "react";
import { useReducer } from "react";
import { useState } from "react";

const initialstate = [];

const reducer = (state, action) => {
  switch (action.type) {
    // case "all":
    //   setactiveButton("all");
    //   return;
    // case "active":
    //   setactiveButton("active");
    //   return notes.filter((item) => !item.completed);

    // case "completed":
    //   setactiveButton("completed");
    //   return notes.filter((item) => item.completed);

    case "addNotes":
      if (!action.payload.trim()) return state;
      return [...state, { name: action.payload, completed: false }];

    case "deleteNotes":
      return state.filter((item, index) => index !== action.index);

    case "markCompleted":
      return state.map((item, index) =>
        index === action.index ? { ...item, completed: !item.completed } : item
      );
    
    case "active":
      console.log(action.payload);
      return action.payload.filter((item) => !item.completed);

    case "completed":
      console.log(action.payload);
      return action.payload.filter((item) => item.completed);

    case "all":
      console.log(action.payload);
      return action.payload;  

    default:
      break;
  }
};

const Try = () => {
  //   const [notes, setnotes] = useState([
  //     {
  //       name: "",
  //       completed: false,
  //     },
  //   ]);
  const [inputState, setInputState] = useState("");
  const [activeButton, setactiveButton] = useState("all");
  const [notes, dispatch] = useReducer(reducer, initialstate);

  console.log({ notes });

  // const filteredNotes = notes.filter((item) => {
  //   if (activeButton === "active") return !item.completed;
  //   if (activeButton === "completed") return item.completed;
  //   if(activeButton == "all") return item;
  //   return true;
  // });

  //   const deleteNotes = (i) => {
  //     const filteredNotes = notes.filter((item, index) => index !== i);
  //     setnotes(filteredNotes);
  //   };

  return (
    <div className="bg-blue-200 h-screen w-full">
      <div className="bg-white p-15 m-auto my-8 rounded-2xl shadow-xl max-w-[800px] mx-auto">
        
          <h1 className="text-6xl font-semibold mb-10">My React To-Do List</h1>

          <div className="flex gap-4 mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
            <button
              onClick={() => {setactiveButton("all")
                dispatch({type:"all", payload: notes})
              }}
              className={` ${
                activeButton === "all"
                  ? "text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
                  : "text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
              }`}
              //className="text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
            >
              All
            </button>
            <button
              onClick={() => {setactiveButton("active")
                dispatch({type:"active", payload: notes})
              }}
              className={` ${
                activeButton === "active"
                  ? "text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
                  : "text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
              }`}

              // className="text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
            >
              Active
            </button>
            <button
              onClick={() => {setactiveButton("completed")
                dispatch({type:"completed", payload: notes})
              }}
              className={` ${
                activeButton === "completed"
                  ? "text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
                  : "text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
              }`}
              //className="text-2xl text-black px-6 py-2 rounded-xl"
            >
              Completed
            </button>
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
            onClick={() => {
              dispatch({ type: "addNotes", payload: inputState });
              setInputState("");
            }}
            className="rounded-xl h-16 text-xl px-5 font-semibold border-3 bg-[#3177d6] text-white"
          >
            Add To-Do
          </button>
        </div>

        {notes.map((item, index) => (
          <div key={index} className="flex items-center gap-2 relative">
            <input
              checked={item.completed}
              onChange={() => dispatch({ type: "markCompleted", index })}
              type="checkbox"
              className="h-6 w-6"
            />
            <input
              onChange={() => {}}
              type="text"
              value={item.name}
              readOnly
              className="w-9/12 mb-3 px-5 text-2xl text-black focus:outline-none"
            />
            <button
              //   onClick={(e) => {
              //     deleteNotes(index);
              //   }}
              onClick={() => dispatch({ type: "deleteNotes", index })}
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

export default Try;
