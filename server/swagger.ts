export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "EngenhoCRM API",
    version: "1.0.0",
    description: "API REST completa para gestão de projetos, tarefas, clientes e agendamentos para engenheiros",
  },
  servers: [
    {
      url: "/api",
      description: "API Server",
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string" },
          username: { type: "string" },
          name: { type: "string" },
          email: { type: "string" },
          phone: { type: "string", nullable: true },
          role: { type: "string", enum: ["admin", "engineer"] },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Client: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          company: { type: "string" },
          email: { type: "string" },
          phone: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Project: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          description: { type: "string" },
          clientId: { type: "string" },
          engineerId: { type: "string" },
          status: { type: "string", enum: ["ativo", "pausado", "concluido", "atrasado"] },
          deadline: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Task: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
          projectId: { type: "string", nullable: true },
          priority: { type: "string", enum: ["baixa", "media", "alta", "urgente"] },
          status: { type: "string", enum: ["pendente", "andamento", "finalizada"] },
          dueDate: { type: "string" },
          assigneeId: { type: "string" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Schedule: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          date: { type: "string" },
          time: { type: "string" },
          location: { type: "string" },
          type: { type: "string", enum: ["inspecao", "reuniao", "execucao", "outros"] },
          engineerId: { type: "string" },
          projectId: { type: "string", nullable: true },
          googleCalendarEventId: { type: "string", nullable: true },
          createdAt: { type: "string", format: "date-time" },
        },
      },
      Webhook: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          url: { type: "string" },
          events: { type: "array", items: { type: "string" } },
          active: { type: "boolean" },
          createdAt: { type: "string", format: "date-time" },
        },
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["Authentication"],
        summary: "Register new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["username", "password", "name", "email"],
                properties: {
                  username: { type: "string" },
                  password: { type: "string" },
                  name: { type: "string" },
                  email: { type: "string" },
                  phone: { type: "string" },
                  role: { type: "string", enum: ["admin", "engineer"] },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "User registered successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    user: { $ref: "#/components/schemas/User" },
                    token: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Authentication"],
        summary: "Login",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["username", "password"],
                properties: {
                  username: { type: "string" },
                  password: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Login successful",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    user: { $ref: "#/components/schemas/User" },
                    token: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Authentication"],
        summary: "Get current user",
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: "Current user data",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/User" },
              },
            },
          },
        },
      },
    },
    "/clients": {
      get: {
        tags: ["Clients"],
        summary: "List all clients",
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            in: "query",
            name: "search",
            schema: { type: "string" },
            description: "Search query",
          },
        ],
        responses: {
          200: {
            description: "List of clients",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Client" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Clients"],
        summary: "Create new client",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "company", "email", "phone"],
                properties: {
                  name: { type: "string" },
                  company: { type: "string" },
                  email: { type: "string" },
                  phone: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: "Client created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Client" },
              },
            },
          },
        },
      },
    },
    "/webhooks/n8n/receive": {
      post: {
        tags: ["Webhooks"],
        summary: "Receive webhook from n8n",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Webhook received",
          },
        },
      },
    },
  },
  tags: [
    { name: "Authentication", description: "Authentication endpoints" },
    { name: "Clients", description: "Client management" },
    { name: "Projects", description: "Project management" },
    { name: "Tasks", description: "Task management" },
    { name: "Schedules", description: "Schedule management" },
    { name: "Webhooks", description: "Webhook management and n8n integration" },
  ],
};
