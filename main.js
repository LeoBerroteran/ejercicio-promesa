const URL = "https://jsonplaceholder.typicode.com/users";

fetch(URL)
  .then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }
    return respuesta.json();
  })
  .then((usuarios) => {
    const usuariosGwenborough = usuarios.filter(
      (usuario) => usuario.address.city === "Gwenborough"
    );

    usuariosGwenborough.forEach((usuario) => {
      console.log(`Nombre: ${usuario.name} | Email: ${usuario.email}`);
    });
  })
  .catch((error) => {
    console.error("Error:", error);
  });