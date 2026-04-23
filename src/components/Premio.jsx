

function Premio({ onColetar }) {
  return (
    <div>
      <img src="/mario-bg.png" alt="premio" width="150" />
      <button onClick={onColetar}>Coletar 🍄</button>
    </div>
  );
}

export default Premio;