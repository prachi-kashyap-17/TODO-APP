/*function Todoitem({ todoname, tododate, ondelete }) {
  return (
    <div
      className="container text-center"
      style={{
        borderRadius: "16px",
        marginTop: "10px",
        width: "60%",
        marginLeft: "auto",
        marginRight: "auto",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        background: " #121212",
        color: "white",
        padding: "10px",
      }}
    >
      <div className="row">
        <div className="col-6">{todoname}</div>
        <div className="col-4">{tododate}</div>
        <div className="col-2">
          <button
            type="button"
            style={{ marginTop: "5px", marginBottom: "5px" }}
            className="btn btn-danger"
            onClick={() => ondelete(todoname)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default Todoitem;*/

import styles from "./Todoitems.module.css";

function Todoitem({ todoname, tododate, ondelete }) {
  return (
    <div className={styles.containerBox}>
      <div className={styles.rowBox}>
        <div className={styles.name}>{todoname}</div>
        <div className={styles.date}>{tododate}</div>
        <div className={styles.buttonBox}>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => ondelete(todoname)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todoitem;
