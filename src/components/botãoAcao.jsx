export default function BotaoAcao() {

  function handleClick() {
    alert("Aguarde novidades - página em desenvolvimento!");
  }

  return (
    <button onClick={handleClick} style={estiloBotao}>
      Próxima Página
    </button>
  );
}

const estiloBotao = {
  padding: "10px 20px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px"
};