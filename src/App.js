import React from "react";
import "./App.css";
import { NavBar } from "./components/Navbar";
import { Footer } from "./components/footer";
import { data } from "./assets/data.js";
import { Landing } from "./components/Landing";
import { Cvpage } from "./components/Cvpage";
import { Contact } from "./components/Contact";
import Pomodoro from "./components/Pomodoro";
import TodoList from "./components/TodoList";

export const JsonContext = React.createContext({});

function App() {
  return (
    <div className="App">
      <JsonContext.Provider value={data}>
        <NavBar />
        <main className="app-body">
          <Landing />
          <Cvpage />
          <Pomodoro />
          <TodoList />
          <Contact />
        </main>
        <Footer />
      </JsonContext.Provider>
    </div>
  );
}

export default App;
