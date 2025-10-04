function Usuario({ nombre, edad, email }) {
  return (
    <div className="usuario-card">
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default Usuario;
