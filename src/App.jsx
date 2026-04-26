import Appname from "./Appname";
import Addtodo from "./Addtodo";
import Todoitems from "./Todoitems";
import { useState } from "react";
import Welcome from "./welcome";

function App() {
  const [todoitems, settodoitems] = useState([]);

  let handlenewitem = (itemname, itemdate) => {
    const createnewtodo = [...todoitems, { names: itemname, date: itemdate }];
    settodoitems(createnewtodo);
  };

  const ondeleteclick = (namee) => {
    const newtodoitemhere = todoitems.filter((item) => item.names !== namee);
    settodoitems(newtodoitemhere);
  };

  return (
    <>
      <Appname></Appname>
      <Addtodo onNewitem={handlenewitem}></Addtodo>
      {todoitems.length === 0 && <Welcome></Welcome>}
      <Todoitems
        todoitems={todoitems}
        ondeleteclick={ondeleteclick}
      ></Todoitems>
    </>
  );
}
export default App;
