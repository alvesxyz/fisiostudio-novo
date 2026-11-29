# FisioStudio, site v2 (proposta do Projeto 360º)

Site estático em HTML/CSS e JavaScript simples, sem build. Inspirado na estrutura e no acabamento de sites de clínicas de referência, com as cores do logótipo da FisioStudio.

```bash
python3 -m http.server 8000
```

## Páginas

- `index.html`: herói com barra de marcação, apresentação, fases da vida, especialidades (carrossel), saúde pélvica, onde tratamos (clínica, domicílio, lares), números, perguntas frequentes, lares e empresas.
- `marcar.html`: pedido de marcação (aceita `?servico=`, `?local=` e `?para=` vindos da barra do topo e dos botões).
- `lares.html`: proposta para lares e centros de dia, com pedido de dossier ou demonstração.

## Notas

- **Fotografias provisórias**, do Unsplash (licença Unsplash). Trocar pelas fotografias reais da clínica e da equipa em `assets/img/`, mantendo os nomes dos ficheiros.
- Os formulários enviam para fisiostudioab@gmail.com através do FormSubmit (formsubmit.co, sem conta). No primeiro envio chega um email de ativação a essa caixa: clicar uma vez em "Activate Form".
- O rodapé não mostra o n.º da licença de funcionamento (não disponível); o Reg. ERS 1058/2016 pede-o na publicidade em saúde.
- Equipa apresentada por especialidade, sem nomes nem cédulas.
- Validar com a gerência as condições da sessão de demonstração gratuita.

## Sistema visual

Fundo neutro #f6f6f4, painéis carvão #262626 com cantos de 2rem, laranja do logótipo #EF8120 nas ações de marcação. Títulos em Albert Sans 300 em duas tonalidades; texto em Atkinson Hyperlegible Next (pensada para baixa visão). Contexto em `PRODUCT.md`; direção em `.impeccable/surfaces/index-html.md`.
