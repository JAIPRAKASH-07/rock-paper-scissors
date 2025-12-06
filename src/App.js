import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const choices = ["Rock", "Paper", "Scissors"];

  const handleUserChoice = (choice) => {
    setUserChoice(choice);

    // Generate computer's choice randomly
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    setComputerChoice(computerChoice);

    // Determine the result
    determineWinner(choice, computerChoice);
  };

  const determineWinner = (user, computer) => {
    if (user === computer) {
      setResult("It's a Tie!");
    } else if (
      (user === "Rock" && computer === "Scissors") ||
      (user === "Scissors" && computer === "Paper") ||
      (user === "Paper" && computer === "Rock")
    ) {
      setResult("You Win!");
      setUserScore(userScore + 1);
    } else {
      setResult("Computer Wins!");
      setComputerScore(computerScore + 1);
    }
  };

  return (
    <div className="App">
      <h1>Rock, Paper, Scissors</h1>
      <div>
        <p>Your Score: {userScore}</p>
        <p>Computer's Score: {computerScore}</p>
      </div>

      <div className="choices">
        {choices.map((choice, index) => (
          <button key={index} onClick={() => handleUserChoice(choice)}>
            {choice}
          </button>
        ))}
      </div>

      <div className="results">
        <p>Your Choice: <strong>{userChoice}</strong></p>
        <p>Computer's Choice: <strong>{computerChoice}</strong></p>
        <p><strong>{result}</strong></p>
      </div>
    </div>
  );
};

export default App;
