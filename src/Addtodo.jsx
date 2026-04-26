import { useState } from "react";

function Addtodo({ onNewitem }) {
  const [todoname, settodoname] = useState("");
  const [tododate, settododate] = useState("");

  const handleonchangename = (event) => {
    settodoname(event.target.value);
  };

  const handleonchangedate = (event) => {
    settododate(event.target.value);
  };

  const handleonbuttonclicked = () => {
    if (todoname === "" || tododate === "") {
      alert("input box is empty");
      return;
    }
    onNewitem(todoname, tododate);
    settodoname("");
    settododate("");
  };

  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-6">
          <input
            type="text"
            placeholder="enter work"
            value={todoname}
            onChange={handleonchangename}
            className="w-100"
            style={{ height: "35px" }}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            value={tododate}
            onChange={handleonchangedate}
            className="w-100"
            style={{ height: "35px" }}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success"
            onClick={handleonbuttonclicked}
            style={{ height: "35px" }}
          >
            add
          </button>
        </div>
      </div>
    </div>
  );
}

export default Addtodo;
