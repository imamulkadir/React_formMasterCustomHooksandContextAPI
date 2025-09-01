import React from "react";

const ReusableForm = ({
  // formTitle,
  submitButtonText = "Submit",
  handleSubmit,
  children,
}) => {
  const handleLocalSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      password: e.target.password.value,
      email: e.target.email.value,
    };
    handleSubmit(data);
  };
  return (
    <div>
      <h3>Reusable Form</h3>
      {/* <h2>{formTitle}</h2> */}
      {children}
      <form onSubmit={handleLocalSubmit}>
        <input type="text" name="name" />
        <br />
        <input type="email" name="email" />
        <br />
        <input type="password" name="password" />
        <br />
        <br />
        <button type="submit">{submitButtonText}</button>
      </form>
    </div>
  );
};

export default ReusableForm;
