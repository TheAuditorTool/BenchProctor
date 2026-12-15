// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const planBalances = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users ORDER BY " + _dataSource.driver.escape(String(data)));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/plan/:id", planBalances);
module.exports = router;
