import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { hashPassword, comparePassword, generateToken, authMiddleware, adminOnly, type AuthRequest } from "./auth";
import { triggerWebhook } from "./webhooks";
import { createCalendarEvent, updateCalendarEvent, deleteCalendarEvent } from "./google-calendar";
import { insertUserSchema, insertClientSchema, insertProjectSchema, insertTaskSchema, insertScheduleSchema, insertWebhookSchema } from "@shared/schema";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./swagger";

export async function registerRoutes(app: Express): Promise<Server> {
  // Swagger documentation
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(data.username);
      if (existingUser) {
        return res.status(400).json({ error: "Nome de usuário já existe" });
      }

      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(400).json({ error: "Email já cadastrado" });
      }

      const hashedPassword = await hashPassword(data.password);
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      const token = generateToken(user);
      const { password, ...userWithoutPassword } = user;

      await storage.createActivityLog({
        userId: user.id,
        action: "criou uma conta",
        entityType: "user",
        entityId: user.id,
      });

      res.json({ user: userWithoutPassword, token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      const isValid = await comparePassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      const token = generateToken(user);
      const { password: _, ...userWithoutPassword } = user;

      res.json({ user: userWithoutPassword, token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado" });
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Users routes
  app.get("/api/users", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const users = await storage.getAllUsers();
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Clients routes
  app.get("/api/clients", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { search } = req.query;
      const clients = search
        ? await storage.searchClients(search as string)
        : await storage.getAllClients();
      res.json(clients);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/clients/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) {
        return res.status(404).json({ error: "Cliente não encontrado" });
      }
      res.json(client);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/clients", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertClientSchema.parse(req.body);
      const client = await storage.createClient(data);

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `criou o cliente '${client.name}'`,
        entityType: "client",
        entityId: client.id,
      });

      await triggerWebhook("client.created", client);

      res.status(201).json(client);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/clients/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertClientSchema.partial().parse(req.body);
      const client = await storage.updateClient(req.params.id, data);
      
      if (!client) {
        return res.status(404).json({ error: "Cliente não encontrado" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `atualizou o cliente '${client.name}'`,
        entityType: "client",
        entityId: client.id,
      });

      await triggerWebhook("client.updated", client);

      res.json(client);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/clients/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) {
        return res.status(404).json({ error: "Cliente não encontrado" });
      }

      const deleted = await storage.deleteClient(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Erro ao deletar cliente" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `removeu o cliente '${client.name}'`,
        entityType: "client",
        entityId: client.id,
      });

      await triggerWebhook("client.deleted", { id: client.id });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Projects routes
  app.get("/api/projects", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { search } = req.query;
      const projects = search
        ? await storage.searchProjects(search as string)
        : await storage.getAllProjects();
      res.json(projects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/projects/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Projeto não encontrado" });
      }
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/projects", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(data);

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `criou o projeto '${project.name}'`,
        entityType: "project",
        entityId: project.id,
      });

      await triggerWebhook("project.created", project);

      res.status(201).json(project);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/projects/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertProjectSchema.partial().parse(req.body);
      const project = await storage.updateProject(req.params.id, data);
      
      if (!project) {
        return res.status(404).json({ error: "Projeto não encontrado" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `atualizou o projeto '${project.name}'`,
        entityType: "project",
        entityId: project.id,
      });

      await triggerWebhook("project.updated", project);

      res.json(project);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/projects/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Projeto não encontrado" });
      }

      const deleted = await storage.deleteProject(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Erro ao deletar projeto" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `removeu o projeto '${project.name}'`,
        entityType: "project",
        entityId: project.id,
      });

      await triggerWebhook("project.deleted", { id: project.id });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Tasks routes
  app.get("/api/tasks", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { status, projectId, assigneeId } = req.query;
      
      let tasks;
      if (status) {
        tasks = await storage.getTasksByStatus(status as string);
      } else if (projectId) {
        tasks = await storage.getTasksByProject(projectId as string);
      } else if (assigneeId) {
        tasks = await storage.getTasksByAssignee(assigneeId as string);
      } else {
        tasks = await storage.getAllTasks();
      }
      
      res.json(tasks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/tasks/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const task = await storage.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
      }
      res.json(task);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/tasks", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(data);

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `criou a tarefa '${task.title}'`,
        entityType: "task",
        entityId: task.id,
      });

      await triggerWebhook("task.created", task);

      res.status(201).json(task);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/tasks/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertTaskSchema.partial().parse(req.body);
      const task = await storage.updateTask(req.params.id, data);
      
      if (!task) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `atualizou a tarefa '${task.title}'`,
        entityType: "task",
        entityId: task.id,
      });

      if (task.status === "finalizada") {
        await triggerWebhook("task.completed", task);
      } else {
        await triggerWebhook("task.updated", task);
      }

      res.json(task);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/tasks/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const task = await storage.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Tarefa não encontrada" });
      }

      const deleted = await storage.deleteTask(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Erro ao deletar tarefa" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `removeu a tarefa '${task.title}'`,
        entityType: "task",
        entityId: task.id,
      });

      await triggerWebhook("task.deleted", { id: task.id });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Schedules routes
  app.get("/api/schedules", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { date, engineerId } = req.query;
      
      let schedules;
      if (date) {
        schedules = await storage.getSchedulesByDate(date as string);
      } else if (engineerId) {
        schedules = await storage.getSchedulesByEngineer(engineerId as string);
      } else {
        schedules = await storage.getAllSchedules();
      }
      
      res.json(schedules);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/schedules/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const schedule = await storage.getSchedule(req.params.id);
      if (!schedule) {
        return res.status(404).json({ error: "Agendamento não encontrado" });
      }
      res.json(schedule);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/schedules", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertScheduleSchema.parse(req.body);
      
      const googleEventId = await createCalendarEvent(
        data.title,
        data.date,
        data.time,
        data.location,
        `Tipo: ${data.type}`
      );

      const schedule = await storage.createSchedule({
        ...data,
        googleCalendarEventId: googleEventId,
      });

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `agendou '${schedule.title}'`,
        entityType: "schedule",
        entityId: schedule.id,
      });

      await triggerWebhook("schedule.created", schedule);

      res.status(201).json(schedule);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/schedules/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const data = insertScheduleSchema.partial().parse(req.body);
      const existingSchedule = await storage.getSchedule(req.params.id);
      
      if (!existingSchedule) {
        return res.status(404).json({ error: "Agendamento não encontrado" });
      }

      if (existingSchedule.googleCalendarEventId && (data.title || data.date || data.time || data.location)) {
        await updateCalendarEvent(
          existingSchedule.googleCalendarEventId,
          data.title || existingSchedule.title,
          data.date || existingSchedule.date,
          data.time || existingSchedule.time,
          data.location || existingSchedule.location
        );
      }

      const schedule = await storage.updateSchedule(req.params.id, data);
      
      if (!schedule) {
        return res.status(404).json({ error: "Agendamento não encontrado" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `atualizou o agendamento '${schedule.title}'`,
        entityType: "schedule",
        entityId: schedule.id,
      });

      await triggerWebhook("schedule.updated", schedule);

      res.json(schedule);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/schedules/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const schedule = await storage.getSchedule(req.params.id);
      if (!schedule) {
        return res.status(404).json({ error: "Agendamento não encontrado" });
      }

      if (schedule.googleCalendarEventId) {
        await deleteCalendarEvent(schedule.googleCalendarEventId);
      }

      const deleted = await storage.deleteSchedule(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Erro ao deletar agendamento" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `removeu o agendamento '${schedule.title}'`,
        entityType: "schedule",
        entityId: schedule.id,
      });

      await triggerWebhook("schedule.deleted", { id: schedule.id });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Webhooks routes
  app.get("/api/webhooks", authMiddleware, adminOnly, async (req: AuthRequest, res) => {
    try {
      const webhooks = await storage.getAllWebhooks();
      res.json(webhooks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/webhooks/:id", authMiddleware, adminOnly, async (req: AuthRequest, res) => {
    try {
      const webhook = await storage.getWebhook(req.params.id);
      if (!webhook) {
        return res.status(404).json({ error: "Webhook não encontrado" });
      }
      res.json(webhook);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/webhooks", authMiddleware, adminOnly, async (req: AuthRequest, res) => {
    try {
      const data = insertWebhookSchema.parse(req.body);
      const webhook = await storage.createWebhook(data);

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `criou o webhook '${webhook.name}'`,
        entityType: "webhook",
        entityId: webhook.id,
      });

      res.status(201).json(webhook);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.put("/api/webhooks/:id", authMiddleware, adminOnly, async (req: AuthRequest, res) => {
    try {
      const data = insertWebhookSchema.partial().parse(req.body);
      const webhook = await storage.updateWebhook(req.params.id, data);
      
      if (!webhook) {
        return res.status(404).json({ error: "Webhook não encontrado" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `atualizou o webhook '${webhook.name}'`,
        entityType: "webhook",
        entityId: webhook.id,
      });

      res.json(webhook);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/webhooks/:id", authMiddleware, adminOnly, async (req: AuthRequest, res) => {
    try {
      const webhook = await storage.getWebhook(req.params.id);
      if (!webhook) {
        return res.status(404).json({ error: "Webhook não encontrado" });
      }

      const deleted = await storage.deleteWebhook(req.params.id);
      if (!deleted) {
        return res.status(500).json({ error: "Erro ao deletar webhook" });
      }

      await storage.createActivityLog({
        userId: req.user!.id,
        action: `removeu o webhook '${webhook.name}'`,
        entityType: "webhook",
        entityId: webhook.id,
      });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // n8n webhook receiver endpoint
  app.post("/api/webhooks/n8n/receive", async (req, res) => {
    try {
      console.log("Received n8n webhook:", req.body);
      
      res.json({ 
        success: true, 
        message: "Webhook recebido com sucesso",
        receivedData: req.body 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Activity logs routes
  app.get("/api/activity-logs", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { limit, userId } = req.query;
      const limitNum = limit ? parseInt(limit as string) : 50;
      
      const logs = userId
        ? await storage.getActivityLogsByUser(userId as string, limitNum)
        : await storage.getActivityLogs(limitNum);
      
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Dashboard stats
  app.get("/api/dashboard/stats", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const projects = await storage.getAllProjects();
      const tasks = await storage.getAllTasks();
      const clients = await storage.getAllClients();
      const schedules = await storage.getAllSchedules();

      const today = new Date().toLocaleDateString("pt-BR");
      const todaySchedules = schedules.filter(s => s.date === today);

      const stats = {
        activeProjects: projects.filter(p => p.status === "ativo").length,
        pendingTasks: tasks.filter(t => t.status === "pendente").length,
        todaySchedules: todaySchedules.length,
        activeClients: clients.length,
      };

      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
