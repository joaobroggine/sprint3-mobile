# Challenge Mottu - Mobile (Updated)

## Nome do app
Challenge Mottu - Mobile

## Proposta e funcionalidades
App mobile de exemplo para o desafio Mottu. Implementa:
- Autenticação (Login, Registro, Logout) via API .NET (/api/auth).
- CRUD de Motos (List, Create, Delete, Edit basic) via API .NET (/api/motos).
- CRUD de Endereços (List, Create, Delete) via API .NET (/api/enderecos).
- Tema (claro/escuro) via ThemeContext (já presente no projeto).
- Armazenamento de token com AsyncStorage.

## Estrutura de pastas
- `screens/` - telas do app (Login, Register, MotosCrudScreen, EnderecosCrudScreen, etc)
- `services/` - integração HTTP (api.js)
- `context/` - AuthContext
- `components/` - componentes reutilizáveis
- `theme/` - ThemeContext e estilos

## Integrantes
- [Insira seu nome aqui] - RM: [insira RM] - GitHub: [insira URL]

## Como rodar
1. Abra o backend (.NET) e rode a API (ex.: `dotnet run`) na porta 5000 (ou ajuste `services/api.js`).
2. No projeto mobile, rode `npm install` e `npm start` (Expo).
3. Execute no emulador ou dispositivo. Se usar Android emulator, o app espera API em `http://10.0.2.2:5000`.

## Observações
- O projeto inclui ESLint e Prettier configurações básicas.
- Não inclui vídeo de apresentação (você precisa gravar localmente). Recomendo usar o app em emulador e gravar a tela mostrando as telas de Login, Registro, Logout e CRUD de Motos/Endereços.
