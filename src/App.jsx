import { useState} from "react";``
import Header from "./Components/Header.jsx"
import Userinput from "./Components/Userinput.jsx"

function App() {
      const [initial, setInitial] = useState(10000);
      const [annual, setAnnual] = useState(300);
      const [rate, setRate] = useState(5.5);
      const [duration, setDuration] = useState(12);
  
      return(
          <>
          <Header/>
          <Userinput
          initial={initial} setInitial={setInitial}
          annual={annual} setAnnual={setAnnual}
          rate={rate} setRate={setRate}
          duration={duration} setDuration={setDuration}
          />
          </>
      );
  }
  
  export default App;



  