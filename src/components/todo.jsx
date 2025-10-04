import { useRef, useState } from "react";
import Item from "./item";

const Todo = () => {
  // const [task, setTask] = useState("");
  const inputRef = useRef();
  const [tasks, setTasks] = useState([
    "Do shopping",
    "Play games",
    "Learn react",
  ]);

  const handleAdd = () => {
    // setTasks((prevTasks) => {
    //   return [...prevTasks, task];
    // });
    // setTask("");
    const value = inputRef.current.value;
    setTasks((prevTasks) => {
      return [...prevTasks, value];
    });
    inputRef.current.value = "";
  };

  const handleRemove = (i) => {
    // setTasks(tasks.filter((task, j) => i !== j));
    setTasks((prevTasks) => prevTasks.filter((task, j) => i !== j));
    // setTasks(() => tasks.filter((task, j) => i !== j));
  };
  return (
    <div className="todo-wrapper">
      <input
        type="text"
        placeholder="What u wanna do today"
        ref={inputRef}
        // value={task}
        // onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <p>{inputRef.current?.value}</p>
      <ul>
        {tasks.map((task, i) => {
          return <Item key={i} task={task} i={i} handleRemove={handleRemove} />;
        })}
      </ul>
    </div>
  );
};

export default Todo;
