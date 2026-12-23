// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenTerms(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const topic = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const slotSlip = (await topic.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  res.json({ name: slotSlip }); return;
}

module.exports = { reopenTerms };
