import { useState } from "react";
import Header from "./Components/Header.jsx"
import Userinput from "./Components/Userinput.jsx"
import Results from "./Components/Results.jsx"

function App() {
    const [userInput, setUserInput] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue){
    setUserInput(prevUserInput=>{
      const updatedUserInput = {...prevUserInput};
      updatedUserInput[inputIdentifier] = +newValue;
      return updatedUserInput;
    });
  }

  return(
    <>
      <Header/>
      <Userinput userInput={userInput} onChange={handleChange}/>
      {!inputIsValid && <p className="center">Please enter a duration greater than zero.</p>}
      {inputIsValid && <Results input={userInput}/>}
    </>
  );
}

export default App;