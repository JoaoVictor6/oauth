# Projeto de Estudo: OAuth 2.0

Este projeto é um estudo sobre a implementação do protocolo **OAuth 2.0**.
O objetivo é entender na prática como funciona o fluxo de autorização e como diferentes serviços podem se comunicar de forma segura sem compartilhar credenciais do usuário.

## Objetivo do OAuth 2.0

O OAuth 2.0 é um protocolo de **autorização** que permite que uma aplicação (cliente) acesse recursos protegidos de outra aplicação (servidor), em nome do usuário e com o seu consentimento, sem expor suas credenciais diretamente.

Exemplo prático: quando você usa sua conta do Google ou Facebook para fazer login em outro site sem precisar criar uma nova senha.
> Esses serviços nao necessariamente usam esse protocolo, porém é um exemplo valido

## Entidades do Exemplo

### Serviço A (Cliente)

* Uma aplicação de **abaixo-assinados**.
* Para assinar um abaixo-assinado, o usuário precisa estar autenticado.
* Em vez de gerenciar logins, delega a autenticação ao Serviço B.

### Serviço B (Servidor de Autorização + Resource Server)

* Mantém uma **base de usuários**.
* Expõe um mecanismo de **login via OAuth 2.0**.
* Permite que aplicações externas (como o Serviço A) solicitem acesso a informações do usuário mediante escopos.

### Usuário

* Quem interage com o Serviço A.
* Dá o **consentimento** no Serviço B para que o Serviço A possa realizar ações em seu nome.

## Fluxo de Autorização (Authorization Code + PKCE)

1. O usuário acessa o **Serviço A** e clica em “Entrar com Serviço B”.
2. O Serviço A redireciona o usuário para o **Serviço B**, enviando um `code_challenge` (PKCE).
3. O usuário faz login no Serviço B e concede permissão.
4. O Serviço B redireciona de volta para o Serviço A com um **authorization code**.
5. O Serviço A troca o authorization code + `code_verifier` pelo **access token** na rota `/token` do Serviço B.
6. Com o access token, o Serviço A pode acessar recursos protegidos no Serviço B (ex.: dados básicos do usuário).

## Referências

* [RFC 6749 - OAuth 2.0 Authorization Framework](https://datatracker.ietf.org/doc/html/rfc6749)
* [OAuth 2.0 and OpenID Connect](https://oauth.net/2/)
* [PKCE Extension (RFC 7636)](https://datatracker.ietf.org/doc/html/rfc7636)
