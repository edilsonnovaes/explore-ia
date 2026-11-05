# Diretrizes

- Manter a simplicidade do projeto.
- Priorizar clareza e legibilidade do código.
- Evitar adicionar complexidade desnecessária.
- Documentar novas funcionalidades ou mudanças estruturais quando necessário.

## Stack e estrutura

- Aplicação web em JavaScript, com Next.js (App Router) e React.
- `app/page.js` define a página inicial (`/`).
- `app/layout.js` define o layout raiz e os metadados.
- `app/globals.css` contém os estilos globais.
- `package.json` registra as dependências e os scripts disponíveis; consulte-o como fonte de verdade ao executar comandos.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm run start`: inicia o servidor de produção após a compilação.

## Boas práticas

- Preserve os padrões do Next.js App Router e mantenha componentes no servidor por padrão; use componentes cliente apenas quando houver necessidade de interatividade no navegador.
- Antes de adicionar dependências ou ferramentas, verifique se as existentes atendem à necessidade.
- Ao concluir mudanças, execute as verificações relevantes disponíveis no `package.json`.
