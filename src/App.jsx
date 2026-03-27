import { Suspense } from "react";
import "./App.css";
import Hero from "./Componets/Hero/Hero";
import Navbar from "./Componets/Navebar/Navbar";
import Players from "./Componets/Players/Players";

const PlayerFetch = async () => {
  const res = await fetch("public/data.json");
  return res.json();
};

function App() {
  const playerPromise = PlayerFetch();
  return (
    <>
      <Navbar />
      <Hero />
      <Suspense
        fallback={
          <h2>
            <span className="loading loading-spinner loading-xl"></span>
          </h2>
        }
      >
        <Players playerPromise={playerPromise} />
      </Suspense>
    </>
  );
}

export default App;
