# API Simples Node Para Simulação de Criação de Documentos em Lote

Esta API sempre retorna um array de 10 itens com objetos seguindo os seguintes atributos:

- `nome`
- `descricao`
- `classificacao`
- `arquivo` (boolean)
- `conteudo` (arquivo em base64)

O arquivo usado no retorno é sempre `criacao-documentos-em-lote.pdf`.

## Como executar

```bash
npm start
```

A API sobe na porta `3000` por padrao.

## Exemplo de chamada para teste

```bash
curl http://localhost:3000
```
