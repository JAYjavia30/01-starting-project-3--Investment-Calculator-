export default function Userinput({initialInvestment, onInitialChange, annualInvestment, onAnnualChange, expectedReturn, onReturnChange, duration, onDurationChange}){
    return(
        <section id="user-input">
            <div className="input-group">
            <p>
                <label> Initial Investment</label>
                <input type="number" required value={initialInvestment} onChange={onInitialChange}/>
            </p>

            <p>
                <label> Annual Investment</label>
                <input type="number" required value={annualInvestment} onChange={onAnnualChange}/>
            </p>
            </div>

            <div className="input-group">
            <p>
                <label> Expected Return</label>
                <input type="number" required value={expectedReturn} onChange={onReturnChange}/>
            </p>

            <p>
                <label> Duration</label>
                <input type="number" required value={duration} onChange={onDurationChange}/>
            </p>
            </div>
        </section>
    );
}