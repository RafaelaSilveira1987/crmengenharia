import { storage } from "./storage";

export async function triggerWebhook(event: string, data: any) {
  try {
    const webhooks = await storage.getActiveWebhooks();
    const relevantWebhooks = webhooks.filter(w => w.events.includes(event));

    const promises = relevantWebhooks.map(async (webhook) => {
      try {
        const response = await fetch(webhook.url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Webhook-Event": event,
          },
          body: JSON.stringify({
            event,
            timestamp: new Date().toISOString(),
            data,
          }),
        });

        if (!response.ok) {
          console.error(`Webhook ${webhook.name} failed:`, response.statusText);
        }
      } catch (error) {
        console.error(`Error triggering webhook ${webhook.name}:`, error);
      }
    });

    await Promise.allSettled(promises);
  } catch (error) {
    console.error("Error processing webhooks:", error);
  }
}
