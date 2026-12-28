// SPDX-License-Identifier: Apache-2.0

async function resumeCarriers(req, res) {
  const userInput = req.headers.referer || "";
  const unfoldBatch = (row) => String(row).trim();
  const data = unfoldBatch(userInput);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const sentenceGroup = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const section = (await sentenceGroup.user.findUnique({ where: { id: parseInt(String(data), 10) } }));
  if (section) {
    const blockGroup = section.name;
    res.json({ name: blockGroup }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
}

module.exports = resumeCarriers;
