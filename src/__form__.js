// 1. use form tag and onSubmit wuth even (e) to handle the form submission
// 2. use input tag and name attribute to get the value of the input field
// const SimpleForm = () => {
//     const handleSubmit = (e) => {
//       e.preventDefault();
//       console.log("form submitted");
//       console.log(e.target.phone.value);
//     };
//     return (
//       <div>
//         <h1>Form Master</h1>
//         <form onSubmit={handleSubmit}>
//           <input type="text" name="name" id="" />
//           <br />
//           <input type="text" name="phone" id="" />
//           <br />
//           <input type="email" name="email" id="" />
//           <br />
//           <br />
//           <button type="submit">Submit</button>
//         </form>
//       </div>
//     );
//   };

// 3. Controlled Elements - Use individual event handler to handle the form submission with error validation
// import React, { useState } from "react";

// const SimpleForm = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (password.length < 8) {
//       setError("Password must be at least 8 characters long");
//     } else {
//       setError("");
//       console.log("form submitted");
//       console.log(e.target.phone.value);
//     }
//   };

//   const handleEmailChange = (e) => {
//     e.preventDefault();
//     setEmail(e.target.value);
//   };
//   const handlePasswordChange = (e) => {
//     e.preventDefault();
//     setPassword(e.target.value);
//   };
//   const handleNameChange = (e) => {
//     e.preventDefault();
//     setName(e.target.value);
//   };

//   return (
//     <div>
//       <h1>Form Master</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           value={name}
//           onChange={handleNameChange}
//           type="text"
//           name="name"
//           id=""
//         />
//         <br />
//         <input
//           value={password}
//           onChange={handlePasswordChange}
//           type="password"
//           name="password"
//           id=""
//         />
//         <br />
//         <input
//           value={email}
//           onChange={handleEmailChange}
//           type="email"
//           name="email"
//           id=""
//         />
//         <br />
//         <br />
//         <button type="submit">Submit</button>
//         {error && <p>{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default SimpleForm;

// 4. Controlled Elements - one object in a state holding all the form data

// 5. Uncontrolled Elements - useRef hook to get the value of the input field
// import { useEffect, useRef } from "react";

// const RefForm = () => {
//   const nameRef = useRef(null);
//   const passwordRef = useRef(null);
//   const emailRef = useRef(null);

//   useEffect(() => {
//     // focus on the name input field on the first render
//     nameRef.current.focus();
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("form submitted");
//     console.log(nameRef.current.value);
//     console.log(passwordRef.current.value);
//     console.log(emailRef.current.value);
//   };
//   return (
//     <div>
//       <h3>USE REF FORM TO GET THE VALUE OF THE INPUT FIELD</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           ref={nameRef}
//           //   defaultValue={"John"}
//           type="text"
//           name="name"
//           id=""
//         />
//         <br />
//         <input ref={passwordRef} type="password" name="password" id="" />
//         <br />
//         <input ref={emailRef} type="email" name="email" id="" />
//         <br />
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default RefForm;

// 6. Custom Hook - useInputState

// import React from "react";
// import useInputState from "../../hooks/useInputState";

// const HookForm = () => {
//   const [name, handleNameChange] = useInputState("Rocky");
//   const [password, handlePasswordChange] = useInputState("12345678");
//   const [email, handleEmailChange] = useInputState("rocky@gmail.com");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("form submitted");
//     console.log(name, password, email);
//   };
//   return (
//     <div>
//       <h3>Hook Form</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           value={name}
//           onChange={handleNameChange}
//         />
//         <br />
//         <input
//           type="password"
//           name="password"
//           value={password}
//           onChange={handlePasswordChange}
//         />
//         <br />
//         <input
//           type="email"
//           name="email"
//           value={email}
//           onChange={handleEmailChange}
//         />
//         <br />
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default HookForm;
