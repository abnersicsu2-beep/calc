# Calculadora (cofre offline) — teste no iPhone

## O que é
- Uma calculadora que funciona de verdade. Por trás dela há um cofre cifrado com AES-256-GCM, e a chave é derivada da sua frase com PBKDF2 (310 mil iterações).
- Depois de instalado, o app **não faz nenhuma conexão de rede**. A política de segurança (CSP `connect-src 'none'`) bloqueia qualquer requisição. Os textos ficam só no aparelho e sempre cifrados.

## Como abrir
| Ação | Resultado |
|---|---|
| Digitar um número e **segurar "="** por ~1 s | Tenta abrir o cofre com esse número |
| **Segurar "AC"** e soltar | Aparece um campo discreto. Digite ou dite a frase (em qualquer idioma) e toque em OK/Enter |
| Código ou frase errados | Nada acontece: continua sendo só uma calculadora |
| Senha de coação | Abre "Notas" com uma lista de compras falsa |
| Sair do app ou trocar de app | Trava sozinho |

Maiúsculas, acentos combinados, espaços extras e pontuação (vírgulas e pontos que o ditado insere) são ignorados.

## Teste rápido
1. Código de teste: **2468013579**, depois segure "=". Abre o Salmo 23 em inglês, espanhol, francês e alemão.
2. Toque em **"Criar meu cofre"** e defina sua frase. A partir daí, o código de teste deixa de funcionar.
3. Para adicionar mais livros, vá em **Ajustes → Importar** e escolha arquivos .txt no app Arquivos. Traduções de domínio público estão disponíveis em eBible.org. Para juntar vários capítulos num único livro, marque "Juntar".

## Instalar no iPhone (só a 1ª vez precisa de internet)
O iOS só deixa um app web funcionar offline se ele for aberto uma vez por HTTPS.
1. Publique a pasta num endereço HTTPS. Opções:
   - **GitHub Pages**: crie um repositório e envie estes arquivos (dá para fazer pelo site no celular). Depois ative em Settings → Pages.
   - **Netlify Drop** (pelo computador): arraste a pasta para app.netlify.com/drop.
2. No iPhone, abra o link **no Safari** e toque em Compartilhar → **Adicionar à Tela de Início**.
3. Abra o app pelo ícone uma vez, com internet, e espere 2–3 segundos.
4. Ative o **Modo Avião** e teste. Deve funcionar normalmente.
5. **Recomendado:** apague o site ou o repositório. O app continua funcionando pelo cache, e ninguém consegue enviar uma "atualização" para ele.

## Antes do uso real
- Troque todo o conteúdo de `sample.js` por `window.SAMPLE=null;`. Assim, o exemplo e o código de teste deixam de existir.
- Use uma frase longa (4+ palavras) ou um código de 12+ dígitos.

## Limites honestos
- Um app web no iOS **não consegue bloquear capturas de tela**. Também não há garantia de que a miniatura do alternador de apps seja limpa a tempo, embora o app trave ao sair.
- Se você apagar o app da Tela de Início, ou limpar os dados do Safari, o cofre some. Guarde seus .txt em outro lugar.
- Ditado por voz: em iPhones recentes, vários idiomas são processados no próprio aparelho, mas a Apple pode usar servidores dependendo do idioma ou modelo. Para não depender disso, digite a frase.
- Para usar Argon2, Face ID ou bloqueio de print, o caminho é um app nativo (Swift/Xcode).
