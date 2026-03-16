# Pruebas de API - Evoluciones de Squirtle

Pruebas de integración contra PokéAPI para obtener la cadena de evoluciones de Squirtle.

## Qué hace

- Obtiene datos de Squirtle desde la API
- Extrae los nombres de las evoluciones (squirtle, wartortle, blastoise)
- Obtiene el peso de cada Pokémon
- Ordena alfabéticamente sin usar `.sort()`
- Muestra el resultado

## Requerimientos

- Node.js 16+
- npm

## Instalación

```bash
npm install
```

## Ejecutar tests

```bash
npm test
```

## Salida esperada

```
=== Cadena de Evoluciones de Squirtle (Ordenado Alfabéticamente) ===
blastoise: 855
squirtle: 90
wartortle: 225
```
