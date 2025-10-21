import { Activity, useEffect, useState } from "react";

export default function Effect() {
  //   const [currentTime, setCurrentTime] = useState(new Date());

  // const [count, setCount] = useState(0);

  //   useEffect(() => {
  //     const id = setInterval(() => {
  //       setCurrentTime(new Date());
  //       console.log("Kichu ekta");
  //     }, 1000);
  //     return () => clearInterval(id);
  //   }, []);

  const [users, setUsers] = useState();
  const [id, setId] = useState();
  const [user, setUser] = useState();

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();

      console.log({ data });

      setUsers(data);
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    console.log("Recall");
    const fetchUser = async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users/" + id
      );
      const data = await res.json();

      setUser(data);
    };

    if (id) fetchUser();
  }, [id]);

  return (
    <>
      {/* <div style={{ fontSize: "2rem" }}>
        Current time {currentTime.toString()}
      </div>
      <br />*/}

      {/* <button onClick={() => setCount((prev) => prev - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount((prev) => prev + 1)}>+</button> */}

      <ul style={{ listStyle: "none" }}>
        {users?.map((user) => (
          <li
            key={user?.id}
            style={{
              cursor: "pointer",
              margin: "1rem 0",
              fontWeight: user?.id === id ? "bold" : "normal",
            }}
            onClick={() => {
              if (id === user?.id) {
                setId();
                setUser();
              } else {
                setId(user?.id);
              }
            }}
          >
            {user?.name} ({user?.email})
          </li>
        ))}
      </ul>
      <br />
      <br />
      <br />
      <br />
      <Activity mode={user ? "visible" : "hidden"}>
        <div>
          <p>Name: {user?.name}</p>
          <p>Email: {user?.email}</p>
          <p>Username: {user?.username}</p>
        </div>
      </Activity>
    </>
  );
}
