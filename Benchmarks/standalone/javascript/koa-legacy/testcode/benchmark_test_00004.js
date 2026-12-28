// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const rateCarts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateCarts"])).rows[0]?.value ?? "");
  function combineField(panel) { return String(panel).normalize("NFC"); }
  const data = combineField(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const storeRateCarts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateCarts", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/rate", rateCarts);
router.post("/rate/draft", storeRateCarts);
module.exports = router;
