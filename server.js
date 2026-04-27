const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const FILE_NAME = "criacao-documentos-em-lote.pdf";
const FILE_PATH = path.join(__dirname, FILE_NAME);

function getResponseObject() {
  let base64Content = "";
  let hasFile = false;

  if (fs.existsSync(FILE_PATH)) {
    const fileBuffer = fs.readFileSync(FILE_PATH);
    base64Content = fileBuffer.toString("base64");
    hasFile = true;
  }

  return Array.from({ length: 10 }, (_, index) => ({
    nome: `Documento de criação em lote ${index + 1}`,
    descricao: "Documento PDF em base64",
    classificacao: null,
    arquivo: hasFile,
    conteudo: base64Content,
  }));
}

const server = http.createServer((req, res) => {
  const payload = getResponseObject();

  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });

  res.end(JSON.stringify(payload));
});

server.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
