import { useState } from "react";

const Form = () => {
  const [input, setInput] = useState({
    name: "",
    age: "0",
    gender: "",
  });

  const handleChange = (e) => {
    // if (e.target.name === "name") {
    //   setInput({ ...input, name: e.target.value });
    // } else if (e.target.name === "age") {
    //   setInput({ ...input, age: e.target.value });
    // } else if (e.target.name === "gender") {
    //   setInput({ ...input, gender: e.target.value });
    // }
    setInput((prevInput) => {
      return {
        ...prevInput,
        [e.target.name]: e.target.value,
      };
    });
  };

  return (
    <>
      <input
        type="text"
        name="name"
        value={input.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="age"
        value={input.age}
        onChange={handleChange}
      />
      <select value={input.gender} name="gender" onChange={handleChange}>
        <option value="" disabled>
          Select
        </option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <p>
        My name is {input.name}. My age is {input.age}. I am {input.gender}.
      </p>
    </>
  );
};

export default Form;
