import React from "react";
import useInputState from "../../hooks/useInputState";

const HookForm = () => {
  const [name, handleNameChange] = useInputState("Rocky");
  const [password, handlePasswordChange] = useInputState("12345678");
  const [email, handleEmailChange] = useInputState("rocky@gmail.com");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted");
    console.log(name, password, email);
  };
  return (
    <div>
      <h3>Hook Form</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={name}
          onChange={handleNameChange}
        />
        <br />
        <input
          type="password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
        />
        <br />
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleEmailChange}
        />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default HookForm;
