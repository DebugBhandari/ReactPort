import React, { useEffect, useRef } from "react";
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
  const appRef = useRef(null);

  useEffect(() => {
    const app = appRef.current;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    const blob = { ...pointer };
    let animationFrame;

    const updatePointer = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const animateBlob = () => {
      blob.x += (pointer.x - blob.x) * 0.085;
      blob.y += (pointer.y - blob.y) * 0.085;
      app.style.setProperty("--blob-x", `${blob.x}px`);
      app.style.setProperty("--blob-y", `${blob.y}px`);
      animationFrame = window.requestAnimationFrame(animateBlob);
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });
    animateBlob();

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="App" ref={appRef}>
      <div className="cursor-blob" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-one" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-two" aria-hidden="true" />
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
