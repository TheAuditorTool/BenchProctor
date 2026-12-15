// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const summarizeWorkorders = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const _prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const account = (await _prisma.user.findUnique({ where: { id: parseInt(String(data), 10) } }));
  if (!account) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const name = account.name;
  ctx.body = { name }; return;
}

const router = new Router();
router.post("/summarize", summarizeWorkorders);
module.exports = router;
