// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const summarizeCarriers = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const panel = userInput;
  const data = (panel && panel.length > 0) ? panel : 'default';
  const contentRecord = String(ctx.query.city ?? "none");
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const part = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const notice = '"' + String(contentRecord).replace(/"/g, '""') + '"';
  const card = await part.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + notice);
  ctx.set("X-City", Object.keys(card ?? {}).length > 0 ? "listed" : "new");
  await part.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizeCarriers);
module.exports = router;
