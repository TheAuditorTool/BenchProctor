// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const showDepartments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const chunk = userInput;
  const data = (chunk && chunk.length > 0) ? chunk : 'default';
  const elementPage = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const memo = '"' + String(elementPage).replace(/"/g, '""') + '"';
  const part = appDb.exec("UPDATE users SET locked = 1 WHERE " + memo + " = 1; ANALYZE users;");
  ctx.set("X-City", Object.keys(part ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/departments/show", showDepartments);
module.exports = router;
