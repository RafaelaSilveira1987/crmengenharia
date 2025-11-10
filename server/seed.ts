import { db } from "./db";
import { users } from "@shared/schema";
import { hashPassword } from "./auth";

async function seed() {
  try {
    console.log("🌱 Seeding database...");

    const hashedPassword = await hashPassword("admin123");
    
    await db.insert(users).values({
      username: "admin",
      password: hashedPassword,
      name: "Administrador",
      email: "admin@engenhocrm.com",
      phone: "+55 11 99999-9999",
      role: "admin",
    }).onConflictDoNothing();

    const hashedEngPassword = await hashPassword("eng123");
    
    await db.insert(users).values({
      username: "engenheiro",
      password: hashedEngPassword,
      name: "Engenheiro Teste",
      email: "engenheiro@engenhocrm.com",
      phone: "+55 11 98888-8888",
      role: "engineer",
    }).onConflictDoNothing();

    console.log("✅ Database seeded successfully!");
    console.log("📝 Default users created:");
    console.log("   Admin - username: admin, password: admin123");
    console.log("   Engineer - username: engenheiro, password: eng123");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
