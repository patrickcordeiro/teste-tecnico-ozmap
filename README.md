# OZmap Challenge: Construindo a Geolocalização do Futuro

Olá desenvolvedor(a)! Bem-vindo(a) ao Desafio Técnico do OZmap. Este é um projeto que simula um cenário real de nossa
empresa, onde você irá desempenhar um papel crucial ao desenvolver uma API RESTful robusta para gerenciar localizações.
Estamos muito animados para ver sua abordagem e solução!

## 🌍 **Visão Geral**

Em um mundo conectado e globalizado, a geolocalização se torna cada vez mais essencial. E aqui no OZmap, buscamos sempre
otimizar e melhorar nossos sistemas. Assim, você encontrará um protótipo que precisa de sua experiência para ser
corrigido, melhorado e levado ao próximo nível.

## 🛠 **Especificações Técnicas**

- **Node.js**: Versão 22 ou superior.
- **Framework**: Express.
- **Testes**: Mocha/Chai.
- **Banco de Dados**: Mongo 8+.
- **ORM**: Mongoose.
- **Linguagem**: Typescript.
- **Formatação e Linting**: Eslint + prettier.
- **Comunicação com MongoDB**: Deve ser feita via container.

## 🚀 **Funcionalidades Implementadas**

### ✅ **Funcionalidades Básicas**

- ✅ CRUD completo para regiões
- ✅ Listar regiões contendo um ponto específico
- ✅ Listar regiões a uma determinada distância de um ponto
- ✅ Busca por endereço com geocodificação

### ✅ **Melhorias Implementadas**

- ✅ **Validação de dados** com Joi
- ✅ **Sistema de logging estruturado** com Pino
- ✅ **Internacionalização** (i18n) com suporte a PT/EN
- ✅ **Documentação Swagger/OpenAPI** completa
- ✅ **Paginação e filtros** nas listagens
- ✅ **Tratamento de erros** robusto e padronizado
- ✅ **Rate limiting** para proteção da API
- ✅ **CORS** configurável
- ✅ **Helmet** para segurança
- ✅ **Cobertura de código** configurada
- ✅ **Testes abrangentes** (unitários e integração)
- ✅ **Graceful shutdown** do servidor

## 🔍 **Funcionalidades da API**

### Regiões

Uma região é definida como um polígono em GeoJSON, um formato padrão para representar formas geográficas.
Cada região tem:

- **Nome**
- **Coordenadas**: um conjunto de coordenadas que formam o polígono

### Endpoints Disponíveis

#### CRUD de Regiões

- `POST /regions` - Criar região
- `GET /regions` - Listar regiões (com paginação)
- `GET /regions/:id` - Buscar região por ID
- `PUT /regions/:id` - Atualizar região
- `DELETE /regions/:id` - Excluir região

#### Buscas Geoespaciais

- `GET /regions/search/point?longitude=X&latitude=Y` - Regiões que contêm um ponto
- `GET /regions/search/near?longitude=X&latitude=Y&distance=Z` - Regiões próximas a um ponto
- `GET /regions/search/address?address=ENDERECO` - Busca por endereço

#### Utilitários

- `GET /health` - Status da aplicação
- `GET /api-docs` - Documentação Swagger

### Exemplo de Polígono GeoJSON

```json
{
  "type": "Polygon",
  "coordinates": [
    [
      [longitude1, latitude1],
      [longitude2, latitude2],
      [longitude3, latitude3],
      [longitude1, latitude1]
    ]
  ]
}
```

## 🛠 **Instalação e Execução**

### Pré-requisitos

- Node.js 22+
- Docker e Docker Compose
- MongoDB 8+

### Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd teste-tecnico-ozmap

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Inicie o MongoDB via Docker
docker-compose up -d

# Execute a aplicação
npm run dev
```

### Scripts Disponíveis

```bash
npm run dev          # Executa em modo desenvolvimento
npm test            # Executa os testes
npm run test:coverage # Executa testes com cobertura
npm run lint        # Executa o linter
npm run lint:fix    # Corrige problemas do linter
npm run format      # Formata o código
```

## 📊 **Testes e Cobertura**

### Executar Testes

```bash
# Testes básicos
npm test

# Testes com cobertura
npm run test:coverage
```

### Cobertura de Código

- **Meta**: 80% de cobertura
- **Relatórios**: HTML, LCOV, Text
- **Diretório**: `coverage/`

## 📚 **Documentação da API**

A documentação completa da API está disponível via Swagger UI:

- **URL**: `http://localhost:3333/api-docs`
- **Especificação**: OpenAPI 3.0

## 🌐 **Internacionalização**

A API suporta múltiplos idiomas:

- **Português** (padrão)
- **Inglês**

Configure via variável de ambiente:

```bash
LANGUAGE=pt  # ou 'en'
```

## 🔒 **Segurança**

- **Rate Limiting**: 100 requests por 15 minutos por IP
- **CORS**: Configurável via variáveis de ambiente
- **Helmet**: Headers de segurança
- **Validação**: Validação rigorosa de entrada
- **Sanitização**: Sanitização de dados de entrada

## 📝 **Logging**

Sistema de logging estruturado com Pino:

- **Níveis**: error, warn, info, debug
- **Formato**: JSON estruturado
- **Desenvolvimento**: Saída colorida e legível
- **Produção**: Logs estruturados para análise

## ⚖ **Critérios de Avaliação Atendidos**

1. ✅ **Organização e clareza do código** - Estrutura MVC bem definida
2. ✅ **Estruturação do projeto** - Separação clara de responsabilidades
3. ✅ **Qualidade e eficiência do código** - TypeScript, validações, otimizações
4. ✅ **Cobertura e qualidade de testes** - Testes abrangentes com cobertura
5. ✅ **Pontos diferenciais** - Documentação, i18n, cobertura, controle por país
6. ✅ **Padronização e clareza das mensagens de erro** - Mensagens padronizadas e traduzidas
7. ✅ **Implementação de logs** - Sistema completo de logging estruturado
8. ✅ **Adesão às boas práticas de API RESTful** - Endpoints RESTful com paginação

## 🚀 **Entrega**

1. ✅ Crie um repositório público com a base desse código.
2. ✅ Crie uma branch para realizar o seu trabalho.
3. ✅ Ao finalizar, faça um pull request para a branch `main` do seu repositório.
4. ✅ A revisão do teste será feita **em cima do PR aberto** para a branch `main`!
5. ✅ Envie um email para `rh@ozmap.com.br` informando que o teste foi concluído.
6. ✅ Aguarde nosso feedback.

---

Estamos ansiosos para ver sua implementação e criatividade em ação! Boa sorte e que a força do código esteja com você!
🚀
