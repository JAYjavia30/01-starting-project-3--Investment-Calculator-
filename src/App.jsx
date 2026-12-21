import { useState } from "react";
import Header from "./Components/Header.jsx"
import Userinput from "./Components/Userinput.jsx"
import Results from "./Components/Results.jsx"

function App() {
  const [initialInvestment, setInitialInvestment] = useState('');
  const [annualInvestment, setAnnualInvestment] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [duration, setDuration] = useState('');

  const inputIsValid = duration >= 1;

  function handleInitialChange(event){
    setInitialInvestment(parseFloat(event.target.value) || 0);
  }
  function handleAnnualChange(event){
    setAnnualInvestment(parseFloat(event.target.value) || 0);
  }
  function handleReturnChange(event){
    setExpectedReturn(parseFloat(event.target.value) || 0);
  }
  function handleDurationChange(event){
    setDuration(parseFloat(event.target.value) || 0);
  }

  return(
    <>
      <Header/>
      <Userinput
        initialInvestment={initialInvestment} onInitialChange={handleInitialChange}
        annualInvestment={annualInvestment} onAnnualChange={handleAnnualChange}
        expectedReturn={expectedReturn} onReturnChange={handleReturnChange}
        duration={duration} onDurationChange={handleDurationChange}
      />
      {!inputIsValid && <p className="center">Please enter a duration greater than zero.</p>}
      {inputIsValid && <Results
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
      />}
    </>
  );
}

export default App;