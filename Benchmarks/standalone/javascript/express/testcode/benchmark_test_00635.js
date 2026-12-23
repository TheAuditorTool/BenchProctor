// SPDX-License-Identifier: Apache-2.0

async function batchOrders(req, res) {
  const userInput = req.body?.field || "";
  const [data] = String(userInput).split(',');
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const notice = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  await notice.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { batchOrders };
