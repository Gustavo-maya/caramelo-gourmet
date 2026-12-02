# Caramelo Gourmet — Catálogo e pagamento

Projeto com HTML, CSS e JavaScript, dividido em catálogo e finalização de pedido.

## Como abrir
1. Extraia o ZIP.
2. Abra a pasta `caramelo-gourmet-duas-paginas` no VS Code.
3. Abra `index.html` com a extensão Live Server.

## Arquivos
- `index.html`: catálogo de produtos.
- `pagamento.html`: resumo do pedido e dados do cliente.
- `css/estilos.css`: aparência visual das duas páginas.
- `js/produtos.js`: lista de produtos.
- `js/catalogo.js`: busca, categorias e sacola.
- `js/pagamento.js`: quantidades, subtotal e envio do pedido pelo WhatsApp.

## Como o CSS está conectado
As duas páginas possuem no cabeçalho HTML a linha:
`<link rel="stylesheet" href="css/estilos.css">`

Os nomes das classes usados no HTML e os criados pelo JavaScript também possuem regras correspondentes no arquivo `css/estilos.css`. Por exemplo, a classe `cartao-produto` recebe seus estilos nesse arquivo.

## Atenção
O pagamento é combinado com a loja pelo WhatsApp; o site não processa pagamentos online. Confira o número definido em `WHATSAPP_NUMBER` no arquivo `js/pagamento.js`.


## Inclusão digital e acessibilidade
O site possui uma barra de acessibilidade nas páginas do catálogo e do pedido:
- **A+ e A−:** aumentam ou diminuem o tamanho geral da página.
- **Alto contraste:** muda a visualização para fundo preto, texto claro e links amarelos, facilitando a leitura.
- **Restaurar:** retorna a visualização ao padrão.
- **Pular para o conteúdo principal:** atalho de teclado que aparece quando recebe foco, facilitando a navegação sem mouse.
- Os controles possuem rótulos acessíveis e podem ser acionados pelo teclado.

Esses recursos são uma implementação introdutória de inclusão digital. Eles ajudam pessoas com diferentes necessidades de leitura e navegação a utilizar o catálogo.
