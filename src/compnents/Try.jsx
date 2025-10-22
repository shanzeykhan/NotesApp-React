import React, { useRef } from "react";
import { useReducer } from "react";
import { useState } from "react";

const initialstate = {
  allNotes: [],
  displayNotes: [],
};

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

    case "addNotes": {
      if (!action.payload.trim()) return state;
      const updatedNotes = [
        ...state.allNotes,
        { name: action.payload, completed: false },
      ];
      return {
        allNotes: updatedNotes,
        displayNotes: updatedNotes,
      };
    }
    case "deleteNotes": {
      const updatedNotes = state.allNotes.filter(
        (item, index) => index !== action.index
      );
      return {
        allNotes: updatedNotes,
        displayNotes: updatedNotes,
      };
    }

    case "markCompleted": {
      const updatedNotes = state.allNotes.map((item, index) =>
        index === action.index ? { ...item, completed: !item.completed } : item
      );

      return {
        allNotes: updatedNotes,
        displayNotes: updatedNotes,
      };
    }

    case "active": {
      const updatedlist = state.allNotes.filter((item) => !item.completed);
      return {
        ...state,
        displayNotes: updatedlist,
      };
    }
    case "completed": {
      const updatedlist = state.allNotes.filter((item) => item.completed);
      return {
        ...state,
        displayNotes: updatedlist,
      };
    }

    case "all": {
      const updatedlist = state.allNotes;
      return {
        ...state,
        displayNotes: updatedlist,
      };
    }
    // case "completed":
    //   console.log(action.payload);
    //   return action.payload.filter((item) => item.completed);

    // case "all":
    //   console.log(action.payload);
    //   return action.payload;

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
  const [state, dispatch] = useReducer(reducer, initialstate);

  console.log({ state });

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
    <div className="bg-blue-200 h-screen w-full py-12 px-10">
      <div className="bg-white md:p-15 sm:p-10 p-8 rounded-2xl shadow-xl max-w-[800px] mx-auto">
        <h1 className="md:text-6xl sm:text-4xl text-3xl text-center font-semibold mb-10">My React To-Do List</h1>

        <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
          <button
            onClick={() => {
              setactiveButton("all");
              dispatch({ type: "all" });
            }}
            className={` ${
              activeButton === "all"
                ? "text-lg px-6 sm:text-xl sm:px-10 py-1 sm:py-2 bg-[#3177d6] text-white rounded-xl hover:bg-[#0a56c0] md:text-2xl md:px-12"
                : "text-lg bg-white text-black border-[#cdd2d688] border-2 px-6 rounded-xl py-1 sm:py-2 sm:text-xl sm:px-10 md:text-2xl md:px-12 hover:bg-[#b1bfca56]"
            }`}
            //className="text-2xl bg-[#3177d6] text-white px-12 py-2 rounded-xl"
          >
            All
          </button>
          <button
            onClick={() => {
              setactiveButton("active");
              dispatch({ type: "active" });
            }}
            className={` ${
              activeButton === "active"
                ? "text-lg px-6  sm:text-xl sm:px-10 py-1 sm:py-2 bg-[#3177d6] text-white rounded-xl hover:bg-[#0a56c0] md:text-2xl md:px-12"
                : "text-lg bg-white text-black border-[#cdd2d688] border-2 px-6 py-1 sm:py-2 rounded-xl sm:text-xl sm:px-10 md:text-2xl md:px-12 hover:bg-[#b1bfca56]"
            }`}

            // className="text-2xl bg-white text-black border-[#cdd2d688] border-2 px-12 py-2 rounded-xl"
          >
            Active
          </button>
          <button
            onClick={() => {
              setactiveButton("completed");
              dispatch({ type: "completed" });
            }}
            className={` ${
              activeButton === "completed"
                ? "text-lg px-6 sm:text-xl sm:px-10 py-1 sm:py-2 bg-[#3177d6] text-white rounded-xl hover:bg-[#0a56c0] md:text-2xl md:px-12"
                : "text-lg bg-white text-black border-[#cdd2d688] border-2 px-6 py-1 sm:py-2 rounded-xl sm:text-xl sm:px-10 md:text-2xl md:px-12 hover:bg-[#b1bfca56]"
            }`}
            //className="text-2xl text-black px-6 py-2 rounded-xl"
          >
            Completed
          </button>
        </div>

        <div className="flex flex-wrap justify-between items-center mb-10 pb-8 border-b-2 border-b-[#cdd2d6]">
          <input
            onChange={(e) => {
              setInputState(e.target.value);
            }}
            className="rounded-xl h-15 md:w-9/12 mb-2 md:mb-0 w-full text-xl px-4 font-semibold border-3 border-[#3177d6] focus:outline-[#0e52b1]"
            type="text"
            placeholder="What needs to done?"
            value={inputState}
            onKeyDown={(e)=> {
              console.log({e})
              if(e.key === "Enter"){
                dispatch({ type: "addNotes", payload: inputState });
                setInputState("");
              }
            }}
            name="notes"
          />
          <button
            // onClick={()=>addNotes}
            onClick={() => {
              dispatch({ type: "addNotes", payload: inputState });
              setInputState("");
            }}
            className="rounded-xl h-16 text-xl px-5 font-semibold border-3 bg-[#3177d6] text-white hover:bg-[#0a56c0]"
          >
            Add To-Do
          </button>
        </div>

        {state.displayNotes.map((item, index) => (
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
