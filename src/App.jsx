import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { languages } from "../Components/languages";
import Language from "../Components/Language";
import React from "react";
import clsx from "clsx";
import { getFarewellText, getWord } from "../Components/utils";
import { words } from "../Components/words";
import ReactConfetti from "react-confetti";


function Hangman() {
  const [currentWord, setCurrentWord] = useState(getWord());
  const [guessedLetters, setGuessedLetters] = useState([]);
  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  const keyLetter = alphabet.split("");
  const wordArr = currentWord.split("");

  console.log(currentWord)

  function storeLetter(letter) {
    setGuessedLetters((prevGuessedLetter) =>
      prevGuessedLetter.includes(letter)
        ? prevGuessedLetter
        : [...prevGuessedLetter, letter]
    );
  }

    const wrongGuessCount = guessedLetters.filter(
    (value) => !wordArr.includes(value)
  );
  const isGameOver = wrongGuessCount.length > languages.length;

  const isGameWon = wordArr.every((letter) => guessedLetters.includes(letter));

  const spanWord = wordArr.map((letter, index) => {
    return (
      <span key={letter}>
        {guessedLetters.includes(letter) && letter.toLocaleUpperCase()}
      </span>
    );
  });

  const keyboardElements = keyLetter.map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && wordArr.includes(letter);
    const isWrong = isGuessed && !wordArr.includes(letter);
    const className = clsx("letter", {
      correct: isCorrect,
      wrong: isWrong,
    });
    return (
      <button
      disabled={isGameOver}
        onClick={() => storeLetter(letter)}
        key={letter}
        className={className}
      >
        {letter.toLocaleUpperCase()}
      </button>
    );
  });



  const langChip = languages.map((language, index) => {
    const isLost = wrongGuessCount.length > index;
    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    };
    return (
      <Language
        key={language.name}
        name={language.name}
        dec={styles}
        classId={clsx("chip", { lost: isLost })}
      />
    );
  });

  const gameStatus = clsx("status", {
    won: isGameWon,
    failed: isGameOver,
  });

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const lastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const languageIndex = wrongGuessCount.length - 1;
  const lostLanguage = languageIndex >= 0 && languageIndex < languages.length 
    ? languages[languageIndex] 
    : null;

    function startNewGame(){
      setCurrentWord(getWord())
      setGuessedLetters([])
    }
  return (
    <main>
      {isGameWon && <ReactConfetti recycle={false} numberOfPieces={1000}/>}
      <header>
        <h1> Assembly endgame </h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly
        </p>
      </header>


      
        <div className={gameStatus}>
          {isGameOver ? (
            <div className="content">
              <h2>Game over</h2>
              <p>you lost. the answer was {currentWord}</p>
            </div>
          ) : (
            <div className="content">
              <h2>You win</h2>
              <p>well done</p>
            </div>
          )}
        </div>

         {lastGuessIncorrect && lostLanguage && !isGameOver && (
        <div className="bye">
          <h2>Farewell, {lostLanguage.name}!</h2>
          <p></p>
        </div>
      )}
      

      <div className="language-container">{langChip}</div>
      <div className="word">{spanWord}</div>

      <section className="keyboard">{keyboardElements}</section>

      <h1 className="err"></h1>

      {isGameWon && (
        <div className="newgame" onClick={startNewGame}>
          <p>New game</p>
        </div>
      )}
    </main>
  );
}

export default function App() {
  return <Hangman />;
}
