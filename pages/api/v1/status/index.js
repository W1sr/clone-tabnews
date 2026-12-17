function status(request, response) {
  response.status(200).json({ chave: "aluno do curso.dev" });
}

export default status;
