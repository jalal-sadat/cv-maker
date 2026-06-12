import { useEffect, useState } from "react";
import "./App.css";
import MainComponents from "./components/MainComponents";

function App() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  let check = false;
  if (windowWidth < 900) check = true;
  return (
    <>
      <MainComponents check={check} />
    </>
  );
}
export default App;
