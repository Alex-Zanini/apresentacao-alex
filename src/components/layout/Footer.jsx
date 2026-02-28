export function Footer({ children }) {
  return (
    <footer
      style={{
        backgroundColor: "#545bbe",
        color: "white",
        textAlign: "center",
        padding: "15px",
        fontSize: "14px",
        maxWidth: 1200,
        width: "100%",
        margin: "0 auto",
      }}
    >
      {children}

      <p>© 2026 Alex Zanini. Todos os direitos reservados.</p>
    </footer>
  );
}