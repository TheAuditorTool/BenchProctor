// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const tallyCustomers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = `${userInput}`;
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const piece = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const postingStack = '"' + String(data).replace(/"/g, '""') + '"';
  await piece.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + postingStack);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tally", tallyCustomers);
module.exports = router;
