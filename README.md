# FisioStudio, site v2 (proposta do Projeto 360º)

Site estático em HTML/CSS e JavaScript simples, sem build. Inspirado na estrutura e no acabamento de sites de clínicas de referência, com as cores do logótipo da FisioStudio.

```bash
python3 -m http.server 8000
```

## Páginas

- `index.html`: herói com barra de marcação, apresentação, fases da vida, especialidades (carrossel), saúde pélvica, onde tratamos (clínica, domicílio, lares), números, perguntas frequentes, lares e empresas.
- `marcar.html`: pedido de marcação (aceita `?servico=`, `?local=` e `?para=` vindos da barra do topo e dos botões).
- `artigos.html`: lista de artigos com filtros por tema (Saúde pélvica, Seniores, Postura e dor).
- `artigo-*.html`: um ficheiro por artigo.
- `lares.html`: proposta para lares e centros de dia, com pedido de dossier ou demonstração.

## Como acrescentar um artigo

1. Copiar um dos ficheiros `artigo-*.html` e dar-lhe um nome novo, por exemplo `artigo-postura-no-carro.html`.
2. Trocar o título (no `<title>`, na `meta description` e no `<h1>`), a data, a categoria, o tempo de leitura, a fotografia, o texto e as fontes.
3. Em `artigos.html`, copiar um bloco `<article class="post" data-cat="...">` e apontá-lo para o ficheiro novo. O `data-cat` tem de ser `pelvica`, `seniores` ou `postura` (ou um tema novo, juntando também o botão de filtro).
4. Cada artigo deve ser revisto pelo profissional da área e não pode prometer resultados (regras da ERS).

## Notas

- **Fotografias:** as que começam por `real-` em `assets/img/` são da clínica (sem metadados de localização). As restantes são provisórias, do Unsplash, e podem ser trocadas mantendo o nome do ficheiro. Antes de publicar a sério, confirmar a autorização das pessoas que aparecem nas fotos (RGPD).
- A subscrição da newsletter está no rodapé de todas as páginas e envia o email do subscritor para fisiostudioab@gmail.com (assunto "Subscrição da newsletter"). Guardar estes emails numa lista (por exemplo no Mailchimp ou Brevo) e incluir uma forma de cancelar em cada envio.
- Os formulários enviam para fisiostudioab@gmail.com através do FormSubmit (formsubmit.co, sem conta). No primeiro envio chega um email de ativação a essa caixa: clicar uma vez em "Activate Form".
- O rodapé não mostra o n.º da licença de funcionamento (não disponível); o Reg. ERS 1058/2016 pede-o na publicidade em saúde.
- Equipa apresentada por especialidade, sem nomes nem cédulas.
- Validar com a gerência as condições da sessão de demonstração gratuita.

## Sistema visual

Fundo neutro #f6f6f4, painéis carvão #262626 com cantos de 2rem, laranja do logótipo #EF8120 nas ações de marcação. Títulos em Albert Sans 300 em duas tonalidades; texto em Atkinson Hyperlegible Next (pensada para baixa visão). Contexto em `PRODUCT.md`; direção em `.impeccable/surfaces/index-html.md`.
