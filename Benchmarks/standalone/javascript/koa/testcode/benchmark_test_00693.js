// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pinSuppliers = async (ctx) => {
  const userInput = ctx.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/pin/:id", pinSuppliers);
module.exports = router;
