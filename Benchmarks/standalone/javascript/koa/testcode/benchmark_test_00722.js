// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const approveWorkorders = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const passage = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const snapshotCard = (await passage.user.findUnique({ where: { id: parseInt(String(userInput), 10) } })).name;
  ctx.body = { name: snapshotCard }; return;
}

module.exports = { approveWorkorders };
