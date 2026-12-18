import { useState, useEffect } from "react";
import "./DogGame.css";

function DogGame() {
  const [dogImage, setDogImage] = useState("");
  const [breed, setBreed] = useState("");
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNewDog = () => {
    setLoading(true);
    setMessage("");
    setGuess("");

    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => {
        setDogImage(data.message);

        // Extract the breed folder (e.g., "retriever-golden" or "pug")
        const urlParts = data.message.split("/");
        const breedFolder = urlParts[4]; 

        // Reverse "main-sub" to "sub main" (e.g., "retriever-golden" -> "golden retriever")
        const formattedBreed = breedFolder
          .split("-")
          .reverse()
          .join(" ")
          .toLowerCase();

        setBreed(formattedBreed);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching dog:", error);
        setLoading(false);
      });
  };


  useEffect(() => {
    fetchNewDog();
  }, []);

  const handleGuess = (e) => {
    e.preventDefault();
    if (!guess.trim()) return;

    if (guess.trim().toLowerCase() === breed) {
      setMessage(`✅ Correct! It's a ${breed}!`);
      setScore(score + 1);
    } else {
      setMessage(`❌ Not quite! The correct breed was: ${breed}.`);
    }
  };

  return (
    <div className="game-container">
      <h2 className="game-title">Guess the Dog Breed! 🐶</h2>
      <div className="score-badge">Score: {score}</div>

      {loading ? (
        <p className="loading-text">Loading pup...</p>
      ) : (
        <div>
          <img src={dogImage} alt="Random dog" className="dog-image" />

          <form onSubmit={handleGuess} className="guess-form">
            <input
              type="text"
              className="guess-input"
              placeholder="Enter breed (e.g., pug, husky)"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              Guess
            </button>
          </form>

          {message && <p className="feedback-message">{message}</p>}

          <button onClick={fetchNewDog} className="btn-next">
            Next Dog ➡️
          </button>
        </div>
      )}
    </div>
  );
}

export default DogGame;
