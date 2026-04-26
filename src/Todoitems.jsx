import Todoitem from "./Todoitem";
import styles from "./Todoitems.module.css";
function Todoitems({ todoitems, ondeleteclick }) {
  return (
    <div className={styles.itemcontainer} style={{ marginTop: "30px" }}>
      {todoitems.map((item) => (
        <Todoitem
          key={item.names}
          todoname={item.names}
          tododate={item.date}
          ondelete={ondeleteclick}
        ></Todoitem>
      ))}
    </div>
  );
}
export default Todoitems;
