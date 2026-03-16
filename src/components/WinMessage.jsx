export const WinMessage = ({ score, moves, onReset }) => {
  return (
    <div className="win-message">
      <h2>Congratulations! You won!</h2>
      <p>Your Score: {score}</p>
      <p>Total Moves: {moves}</p>
      <button className="reset-btn" onClick={onReset}>
        Play Again
      </button>
    </div>
  );
};
