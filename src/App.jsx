import "./App.css";
import RefreshIcon from "@mui/icons-material/Refresh";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useState } from "react";

const App = () => {
  const [Counter, setCounter] = useState(0);

  const handlleClickPluse = () => {
    setCounter(Counter + 1);
  };

  const handleclickMinuse = () => {
    if (Counter === 0) {
      return 0;
    } else {
      setCounter(Counter - 1);
    }
  };

  const Reload = () => {
    setCounter(0);
    window.location.reload();
  };

  return (
    <div className="app">
      <div className="container">
        <div
          className="total_amount_card"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(253,230,90,1), rgba(204,254,87,1))",
          }}
        >
          <div className="right" onClick={Reload}>
            <RefreshIcon fontSize={"medium"} />
          </div>

          <div className="card_text">
            <h3 className="total_amount_heading">{Counter}</h3>
          </div>
        </div>

        <form>
          <div className="button_collection">
            <Stack spacing={2} direction="row">
              <Button
                variant="contained"
                className="btn_one"
                onClick={handlleClickPluse}
              >
                +
              </Button>
              <Button
                variant="contained"
                className="btn_two"
                onClick={handleclickMinuse}
              >
                -
              </Button>
            </Stack>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
