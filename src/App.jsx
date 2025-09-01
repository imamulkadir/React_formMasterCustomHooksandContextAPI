import "./App.css";
import Grandpa from "./components/Grandpa/Grandpa";
import HookForm from "./components/HookForm/HookForm";
import RefForm from "./components/RefForm/RefForm";
import ReusableForm from "./components/ReusableForm/ReusableForm";
import SimpleForm from "./components/SimpleForm/SimpleForm";
import StatefullForm from "./components/StatefullForm/StatefullForm";

function App() {
  const handleSignUp = (data) => {
    console.log("Sign Up");
    console.log(data);
  };
  const handleUpdateProfile = (data) => {
    console.log("Update Profile");
    console.log(data);
  };
  return (
    <>
      <h2>Form Master</h2>
      <Grandpa />
      <SimpleForm />
      <StatefullForm />
      <RefForm />
      <HookForm />
      <ReusableForm
        formTitle="Sign Up"
        submitButtonText="Sign Up"
        handleSubmit={handleSignUp}
      >
        <h3>Sign Up</h3>
      </ReusableForm>
      <ReusableForm
        formTitle="Update Profile"
        submitButtonText="Update"
        handleSubmit={handleUpdateProfile}
      >
        <h3>Update Profile</h3>
      </ReusableForm>
    </>
  );
}

export default App;
