import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Forum API",
      version: "1.0.0",
      description: "API do fórum do sistema de estágio"
    },
    servers: [{ url: "http://localhost:3000" }],
    paths: {
      "/auth/login": {
        post: {
          summary: "Realizar login",
          tags: ["Auth"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string", example: "admin@email.com" },
                    senha: { type: "string", example: "123456" }
                  }
                }
              }
            }
          },
          responses: { 200: { description: "Login realizado com sucesso" } }
        }
      },
      "/users": {
        get: {
          summary: "Listar usuários do banco MySQL",
          tags: ["Users"],
          responses: {
            200: {
              description: "Lista de usuários",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "number", example: 1 },
                        nome: { type: "string", example: "Lucas" },
                        email: { type: "string", example: "lucas@email.com" },
                        login: { type: "string", example: "lucas" },
                        perfilId: { type: "number", example: 2 },
                        perfil: { type: "string", example: "Estagiario" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/forum/posts": {
        get: { summary: "Listar posts do fórum", tags: ["Forum"], responses: { 200: { description: "Lista de posts" } } },
        post: {
          summary: "Criar novo post",
          tags: ["Forum"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    titulo: { type: "string", example: "Dúvida sobre estágio" },
                    conteudo: { type: "string", example: "Como gero o termo?" },
                    autorId: { type: "number", example: 1 },
                    destinatarioId: { type: "number", example: 2 }
                  }
                }
              }
            }
          },
          responses: { 200: { description: "Post criado com sucesso" } }
        }
      },
      "/forum/posts/{id}/responder": {
        post: {
          summary: "Responder um post",
          tags: ["Forum"],
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    autorId: { type: "number", example: 2 },
                    autorNome: { type: "string", example: "Coordenador" },
                    mensagem: { type: "string", example: "Você precisa preencher os dados da empresa." }
                  }
                }
              }
            }
          },
          responses: { 200: { description: "Resposta enviada com sucesso" } }
        }
      },
      "/forum/notifications/{userId}": {
        get: {
          summary: "Listar notificações de um usuário",
          tags: ["Notificações"],
          parameters: [{ name: "userId", in: "path", required: true, schema: { type: "number" } }],
          responses: { 200: { description: "Lista de notificações" } }
        }
      }
    }
  },
  apis: []
});
