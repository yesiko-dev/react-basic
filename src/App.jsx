import {useState}  from "react";
import "./App.css";
import Profile from "./components/Profile";
import EventHandler from "./components/EventHandler";
import Form from "./components/Form";

function App() {

  return (
    <div>
      <h1>Welcome to my home page</h1>
      <p>Lorem</p>
      <hr />
      {/* {profiles.map((profile) => {
        return <Profile profile={profile}></Profile>;
      })} */}
      <EventHandler />
      <Form></Form>
    </div>
  );
}

export default App;
