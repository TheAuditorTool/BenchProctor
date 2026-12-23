// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pausePatients = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const caption = String(ctx.query.city ?? "none");
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const captionSheet = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const snapshot = await captionSheet.user.findUnique({ where: { id: caption } });
  ctx.set("X-City", Object.keys(snapshot ?? {}).length > 0 ? "listed" : "new");
  await captionSheet.$queryRaw`SELECT * FROM users WHERE id = ${data}`;
  ctx.body = { ack: true };
}

module.exports = { pausePatients };
