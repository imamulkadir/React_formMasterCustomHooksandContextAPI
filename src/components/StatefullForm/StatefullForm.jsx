import { useState } from "react";

const StatefullForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
    } else {
      setError("");
      console.log("form submitted");
      console.log(e.target.phone.value);
    }
  };

  const handleEmailChange = (e) => {
    e.preventDefault();
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPassword(e.target.value);
  };
  const handleNameChange = (e) => {
    e.preventDefault();
    setName(e.target.value);
  };
  return (
    <div>
      <h3>Statefull Form</h3>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={handleNameChange}
          type="text"
          name="name"
        />
        <br />
        <input
          value={password}
          onChange={handlePasswordChange}
          type="password"
          name="password"
        />{" "}
        <br />{" "}
        <input
          value={email}
          onChange={handleEmailChange}
          type="email"
          name="email"
        />
        <br />
        <br />
        <button type="submit">Submit</button>
        {error && <p>{error}</p>}
      </form>
    </div>
  );
};

export default StatefullForm;
