# Portfólio de Testes de Performance com k6

Repositório de portfólio demonstrando cenários modernos de teste de performance com [k6](https://k6.io/). Todos os exemplos usam dados fictícios, APIs públicas sem restrição de segurança e uma API local para testes agressivos. Nenhuma chave, token real ou dado sensível é versionado.

## APIs e Cenários

- **DummyJSON** — fluxo de e-commerce: login, listar produtos, buscar por categoria, adicionar ao carrinho e finalizar carrinho.
- **Open-Meteo** — consultas parametrizadas com coordenadas de cidades.
- **JSONPlaceholder** — CRUD e relacionamentos (posts/comments).
- **API Local (Node/Express)** — stress, spike e soak tests sem depender de quota externa.

## Stack Gratuita

- k6 (open source)
- Docker + Docker Compose (InfluxDB + Grafana) para observabilidade local
- GitHub Actions (runner público) para automação e quality gate
- Grafana Cloud k6 Free Tier (opcional, via variável de ambiente — nenhum token é commitado)

## Pré-requisitos

- [k6](https://k6.io/docs/get-started/installation/)
- Node.js 18+ (apenas para a API local)
- Docker e Docker Compose (opcional, para observabilidade)

## Estrutura

```
.
├── .github/workflows/        # CI/CD com GitHub Actions
├── docker/                   # Docker Compose (InfluxDB + Grafana)
├── local-api/                # API local para testes agressivos
├── src/
│   ├── helpers/              # Helpers reutilizáveis
│   ├── data/                 # Massa de dados
│   └── scenarios/            # Configurações de cenários
└── tests/
    ├── dummyjson/            # Fluxo de e-commerce
    ├── open-meteo/           # Testes parametrizados
    ├── jsonplaceholder/      # CRUD
    └── local-api/            # Stress, spike e soak
```

## Execução Rápida

### k6 CLI

```bash
# Smoke
k6 run src/scenarios/smoke.js

# Load
k6 run src/scenarios/load.js

# Stress
k6 run src/scenarios/stress.js

# Spike
k6 run src/scenarios/spike.js

# Soak
k6 run src/scenarios/soak.js
```

### API Local

```bash
cd local-api
npm install
npm start
# Acesse http://localhost:3333/health
```

### Docker Compose (InfluxDB + Grafana)

```bash
cd docker
docker compose up -d
# k6 enviando para o InfluxDB
k6 run --out influxdb=http://localhost:8086/k6 src/scenarios/load.js
```

## CI/CD

Os workflows em `.github/workflows/` executam smoke test em cada push e permitem rodar load/stress manualmente. Os thresholds do k6 atuam como quality gate.

## Variáveis de Ambiente

```bash
export DUMMYJSON_USER=usuario_demo
export DUMMYJSON_PASS=senha_demo
```

> Nunca commitar credenciais reais. Os valores acima são apenas ilustrativos para testes na API pública DummyJSON.

## Licença

MIT — uso educacional e de portfólio.