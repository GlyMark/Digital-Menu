# GlyMark QR Menu — MVP 1.0

Menu digital responsivo para restaurante, com português/inglês, categorias, pesquisa, fotografias, preços em MT e contacto/pedidos via WhatsApp.

## 1. Requisitos
- VS Code
- Python 3 instalado (normalmente já disponível no macOS)
- Ligação à internet para carregar as fotografias, fontes e biblioteca do QR Code

## 2. Abrir no VS Code
1. Descompacta a pasta `GlyMark-QR-Menu`.
2. Abre o VS Code.
3. Escolhe File > Open Folder e selecciona `GlyMark-QR-Menu`.

## 3. Executar localmente
No terminal integrado do VS Code, dentro da pasta do projecto, executa:

```bash
python3 -m http.server 8000
```

Depois abre no navegador:

http://localhost:8000

Para parar o servidor, volta ao terminal e pressiona `Control + C`.

Importante: não abras o `index.html` directamente com duplo clique. O menu carrega os produtos a partir de `data/menu.json`, por isso deve ser executado através de um servidor local.

## 4. Personalizar para um restaurante real
Abre `data/menu.json`.

- `restaurant.name`: nome do restaurante (a marca visível no HTML também deve ser ajustada em `index.html`).
- `restaurant.whatsapp`: número internacional sem `+`, espaços ou zeros iniciais. Exemplo de formato Moçambique: `25884XXXXXXX`.
- `products`: lista de produtos.
- `price`: preço numérico em meticais.
- `image`: endereço público da fotografia.
- `name.pt` e `name.en`: nome do produto nos dois idiomas.
- `description.pt` e `description.en`: descrição nos dois idiomas.

Não uses o número de demonstração `258840000000` num restaurante real. Substitui-o pelo WhatsApp autorizado do estabelecimento.

## 5. Gerar o QR Code
1. Publica o menu num endereço HTTPS.
2. Abre `qr-generator.html` no mesmo site.
3. Cola o endereço público completo do menu.
4. Clica em "Gerar QR Code".
5. Lê o QR Code com outro telemóvel e confirma que abre o menu.

O gerador usa a biblioteca QRCode.js através de CDN, pelo que precisa de internet.

## 6. Publicação gratuita inicial
Uma opção para demonstração é GitHub Pages:
1. Cria um repositório GitHub.
2. Envia todos os ficheiros e pastas mantendo a estrutura.
3. Em Settings > Pages, activa a publicação a partir da branch principal (`main`) e da pasta raiz (`/root`).
4. Aguarda a publicação e testa o endereço HTTPS.
5. Usa esse endereço no gerador de QR Code.

Cada restaurante deve ter um endereço próprio ou uma rota própria. Para o primeiro teste, podes publicar esta demonstração e depois duplicar/personalizar o projecto para cada cliente.

## 7. Limitações desta versão
- Não existe painel de administração.
- Os pedidos são enviados para o WhatsApp; não existe carrinho nem pagamento online.
- Os dados do menu são editados manualmente em `data/menu.json`.
- As fotografias de demonstração dependem de serviços externos.
- O QR Code só funciona para clientes depois de o menu estar publicado num endereço acessível pela internet.

## 8. Próximas versões sugeridas
- v1.1: identidade visual e logótipo configuráveis por restaurante.
- v1.2: painel de administração para editar produtos e preços.
- v1.3: vários restaurantes numa única plataforma.
- v2.0: gestão de pedidos, estatísticas e subscrições.


## Funcionalidades adicionadas na versão 1.1

- WhatsApp de demonstração configurado para `+258 834 353 353`.
- Mensagem inicial de WhatsApp configurada em português e inglês.
- Botão de avaliação do Google configurado para o estabelecimento de demonstração 19&19 Pool Bar.
- Os dados de WhatsApp e o link de avaliação podem ser alterados em `data/menu.json` para cada cliente.

**Nota:** o link de avaliação incluído é apenas para demonstração. Antes de entregar o menu a um restaurante, substitua-o pelo link oficial de avaliação desse estabelecimento.


## Correcção 1.1.1

- O botão de avaliação do Google já inclui o link directamente no HTML como destino inicial, evitando que fique em `#` caso o JavaScript não actualize o atributo.
