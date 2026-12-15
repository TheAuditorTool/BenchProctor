// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const listPayouts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  await _prisma.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + orderColumn);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/list", listPayouts);
module.exports = router;
