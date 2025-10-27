import { useState } from "react";
import "./App.css";
import Button from "./components/Button/Button";
import Newsletter from "./components/Newsletter/Newsletter";

function App() {
  const [active, setActive] = useState(true);

  const handleActive = (status) => {
    if (status == true) {
      setActive(true);
    } else {
      setActive(false);
    }
  };
  const addActive = () => {
    setActive(true);
  };

  return (
    <>
      <Button
        active={active}
        handleActive={handleActive}
        addActive={addActive}
      ></Button>
      <Newsletter></Newsletter>
    </>
  );
}

export default App;
