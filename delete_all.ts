import { db } from "./src/db/index.ts";
import { appointments } from "./src/db/schema.ts";

async function run() {
  console.log("Deleting all appointments...");
  await db.delete(appointments);
  console.log("Deleted.");
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
