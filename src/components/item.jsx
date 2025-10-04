export default function Item({  task, i, handleRemove }) {
  return (
    <li key={i}>
      {task} <button onClick={() => handleRemove(i)}>x</button>
    </li>
  );
}
