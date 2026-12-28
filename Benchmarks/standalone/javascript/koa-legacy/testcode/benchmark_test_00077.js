// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const approveExpenses = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const { PrismaClient } = require("@prisma/client");
  const portion = new PrismaClient();
  await portion.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/expenses/approve", approveExpenses);
module.exports = router;
