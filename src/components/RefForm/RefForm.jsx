import { useEffect, useRef } from "react";

const RefForm = () => {
  const nameRef = useRef(null);
  const passwordRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    // focus on the name input field on the first render
    nameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted");
    console.log(nameRef.current.value);
    console.log(passwordRef.current.value);
    console.log(emailRef.current.value);
  };
  return (
    <div>
      <h3>USE REF FORM TO GET THE VALUE OF THE INPUT FIELD</h3>
      <form onSubmit={handleSubmit}>
        <input
          ref={nameRef}
          //   defaultValue={"John"}
          type="text"
          name="name"
        />
        <br />
        <input ref={passwordRef} type="password" name="password" />
        <br />
        <input ref={emailRef} type="email" name="email" />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default RefForm;
