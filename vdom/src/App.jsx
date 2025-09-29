import React from "react";

function App() {
  const [friends, setFriends] = React.useState([
    "Rakib",
    "Akib",
    "Shihab",
    "Faria",
    "Marin",
  ]);
  const [friend, setFriend] = React.useState("");

  return (
    <>
      <div className="container">
        <ul>
          {friends.sort().map((friend, index) => (
            <li key={index}>{friend}</li>
          ))}
        </ul>
        <div className="input-container">
          <input
            type="text"
            value={friend}
            onChange={(e) => setFriend(e.target.value)}
          />
          <button onClick={() => setFriends([...friends, friend])}>Add</button>
        </div>
      </div>
    </>
  );
}

export default App;
