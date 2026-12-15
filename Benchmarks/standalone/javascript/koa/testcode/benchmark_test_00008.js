// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const Router = require("@koa/router");

const finalizePickups = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/finalize", finalizePickups);
module.exports = router;
