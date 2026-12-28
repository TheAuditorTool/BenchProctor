// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockForecasts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = [];
  for (const elementExtent of String(userInput).split(',')) { if (elementExtent !== '') { slot.push(elementExtent); } }
  const data = slot.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const note = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { PrismaClient } = require("@prisma/client");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const notice = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  await notice.$queryRawUnsafe("SELECT * FROM users ORDER BY " + note);
  ctx.body = { ack: true };
}

module.exports = { lockForecasts };
