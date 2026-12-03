# Le Château Confeitaria — site

Landing page da **Le Château Confeitaria** (Balneário Camboriú e Itajaí, anexo ao Hospital Unimed), com os doces feitos pela confeiteira **Alice Mota**. Instagram (link atual): [@merenguecafe_](https://www.instagram.com/merenguecafe_/) · WhatsApp (47) 99286-0093.

Cartaz retrô e saturado com doce de verdade por cima: abertura com um brigadeiro que se monta, nome gigante "LE CHÂTEAU" com os brigadeiros na frente e granulado caindo, faixas correndo, o dia da confeitaria contado em horas, a vitrine correndo de lado, o cardápio em cards, o mural de polaroids e a comanda que imprime no rodapé.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5193/
npm run build     # gera dist/
npm run preview   # serve o dist/ em http://localhost:5193/
```

- `?pronto` abre com tudo já no lugar (sem abertura nem entrada).
- `?tema=matcha` e `?tema=rosa` trocam a paleta inteira.

Cada push na `main` publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml` (`base: './'`, funciona em subpasta).

## Stack

Vite 8 sem framework (HTML, CSS e JS puros), GSAP 3.15 + ScrollTrigger, Lenis 1.3, fontes Dela Gothic One e Zen Kaku Gothic New pelo Fontsource (recorte latino). Versões travadas no `package.json`.

## Onde mexer

| o quê | onde |
|---|---|
| cores (papéis) e temas | `src/styles/tokens.css` |
| textos e fotos de cada seção | `src/sections/*.html` (o plugin do `vite.config.js` troca cada `<!-- @secao nome -->` do `index.html`) |
| estilos de cada seção | `src/sections/*.css`, juntos em `src/styles/site.css` |
| movimento | `src/motion/*.js` (cada arquivo explica o que faz no cabeçalho) |
| fotos | `public/img/fotos/` (WebP, até 960 px) e `public/img/recortes/` (fundo transparente) |

## A confirmar com a Alice

- **Preços** dos seis doces do cardápio (hoje: "A confirmar").
- **Horários** de cada loja e o **endereço** de Balneário Camboriú.
- **Seção "O dia na Merengue"**: os horários (07h, 09h, 15h, 19h) e os textos são rascunho.
- **Link do cardápio completo / delivery** (hoje o botão abre o WhatsApp).
- **Selo "Especialidade"** no brigadeiro.
- **Mural**: mostra fotos da vitrine; fotos de clientes só com autorização.
- **Panorama**: com uma foto larga (3 × 1) da loja, dá para trocar a fileira de fotos por ela.
- **Instagram**: o link ainda aponta para @merenguecafe_; troque em `src/sections/fecho.html` se o perfil mudar de nome.
- **Xícara e garfos do topo** são ilustrações; podem virar recortes de fotos de cima, em fundo liso.
