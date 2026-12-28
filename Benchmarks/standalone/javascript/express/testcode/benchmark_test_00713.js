// SPDX-License-Identifier: Apache-2.0

async function holdTimesheets(req, res) {
  const userInput = req.headers.referer || "";
  const arrangeColumn = (caption) => String(caption).trim();
  const data = arrangeColumn(userInput);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const partField = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const row = (await partField.user.findUnique({ where: { id: parseInt(String(data), 10) } })).name;
  res.json({ name: row }); return;
}

module.exports = { holdTimesheets };
