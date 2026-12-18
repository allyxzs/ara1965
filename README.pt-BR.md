# ara1965 · Mexican Salsa and Tortilla Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Salsas, tortillas e montagem de tacos, escaladas no molcajete.**

## O que faz

Escala seis salsas mexicanas (verde, roja, pico de gallo, guacamole, macha, habanero) para qualquer lote, ajusta a pimenta pelo nível 1–5 e planeja a montagem dos tacos: salsa por taco, masa das tortillas e quantos dias o lote conserva.

## Demo (determinística, offline)

```bash
./bin/ara1965 demo
./bin/ara1965 salsa exemplo/salsa.json
```

```json
{
  "salsa": "salsa_verde",
  "batch_g": 500,
  "tacos": 12,
  "ingredients": {
    "tomatillo": 340,
    "onion": 70,
    "cilantro": 25,
    "jalapeno": 25,
    "garlic": 15,
    "lime": 20,
    "salt": 5
  },
  "heat_score": 4,
  "salsa_per_taco_g": 41.7,
  "masa_g": 336,
  "storage_days": 5,
  "warnings": [
    "rest_30"
  ]
}
```

![Captura de tela](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1965 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1965 serve        # http://127.0.0.1:19650
./bin/ara1965 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1965","porta":19650}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/salsa` | cálculo principal, corpo JSON como `exemplo/salsa.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos centrais, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

A picância varia com a colheita e a variedade — a pontuação é um guia, prove e ajuste. Guacamole e pico de gallo são do dia; refrigere sobras rápido e não guarde salsas cozidas além dos dias mostrados. Não é conselho médico; confira alergias (amendoim e gergelim na salsa macha).

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
