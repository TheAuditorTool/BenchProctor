// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const Router = require("@koa/router");

const extendUnits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendUnits"])).rows[0]?.value ?? "");
  const clause = String(ctx.query.zoom ?? "1");
  const rowPiece = parseFloat(String(clause));
  ctx.set("X-Zoom", String(rowPiece));
  const [data] = String(userInput).split(',');
  const quote = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(quote)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const storeExtendUnits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendUnits", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/units/extend", extendUnits);
router.post("/units/extend/draft", storeExtendUnits);
module.exports = router;
