
## Tokens: de Figma al código

Los tokens de Flux v2 se exportan desde Figma (variables *Primitives* + temas *Light/Dark*) a `tokens/flux.tokens.json`, que es la única fuente de verdad.

```
Figma (variables) → tokens/flux.tokens.json → scripts/build-tokens.mjs → app/tokens.css → componentes
```

- `npm run tokens` regenera `app/tokens.css` a mano.
- `npm run build` (y cada deploy de Vercel) lo regenera automáticamente antes de compilar.
- Los componentes solo usan tokens de tema (`var(--color-bg-primary)`, `var(--color-text-primary)`, etc.), así el cambio de modo claro/oscuro se resuelve en un único lugar.
