## Redis CRUD

Aplicação web para testar operações CRUD no Redis.

### Requisitos

- Docker e Docker Compose instalados

### Como usar com Docker

1. Iniciar todos os serviços:
```
docker-compose up -d
```

2. Abrir navegador em: http://localhost:3000

3. Parar os serviços:
```
docker-compose down
```

4. Parar e remover volumes (limpar dados do Redis):
```
docker-compose down -v
```

### Como usar sem Docker

#### Requisitos

- Node.js instalado
- Redis Server rodando (porta padrão 6379)

#### Passos

1. Instalar dependências:
```
npm install
```

2. Iniciar Redis Server (se não estiver rodando):
```
redis-server
```

3. Iniciar o servidor:
```
npm start
```

4. Abrir navegador em: http://localhost:3000

### Funcionalidades

- Criar: Adiciona nova chave/valor no Redis
- Ler: Busca valor por chave
- Atualizar: Modifica valor existente
- Deletar: Remove chave do Redis
- Listar: Exibe todas as chaves e valores armazenados

### Estrutura

- server.js: API REST com Express e Redis
- public/index.html: Interface HTML
- public/styles.css: Estilos minimalistas
- public/script.js: Lógica de interação com API
- Dockerfile: Imagem Docker da aplicação
- docker-compose.yml: Orquestração dos serviços
