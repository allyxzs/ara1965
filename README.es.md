# ara1965 · Mexican Salsa and Tortilla Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Salsas, tortillas y armado de tacos, escalados en el molcajete.**

## Qué hace

Escala seis salsas mexicanas (verde, roja, pico de gallo, guacamole, macha, habanero) a cualquier lote, ajusta el chile por nivel 1–5 y planifica el armado de tacos: salsa por taco, masa para las tortillas y cuántos días se conserva el lote.

## Demo (determinista, sin conexión)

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

![Captura de pantalla](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1965 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1965 serve        # http://127.0.0.1:19650
./bin/ara1965 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1965","porta":19650}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/salsa` | cálculo principal, cuerpo JSON como `exemplo/salsa.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos centrales, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

El picante varía con la cosecha y la variedad: la puntuación es una guía, prueba y ajusta. El guacamole y el pico de gallo son del día; refrigera las sobras pronto y no guardes salsas cocidas más allá de los días mostrados. No es consejo médico; revisa alergias (cacahuate y sésamo en la salsa macha).

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
