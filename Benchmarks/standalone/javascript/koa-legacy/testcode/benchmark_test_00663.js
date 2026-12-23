// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const pinLeads = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const item = String(ctx.query.owner ?? "none");
  const { PrismaClient } = require("@prisma/client");
  const entryRecord = new PrismaClient();
  const text = await entryRecord.user.findUnique({ where: { id: item } });
  ctx.set("X-Owner", Object.keys(text ?? {}).length > 0 ? "listed" : "new");
  await entryRecord.$queryRaw`SELECT * FROM users WHERE id = ${data}`;
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/leads/pin", pinLeads);
module.exports = router;
