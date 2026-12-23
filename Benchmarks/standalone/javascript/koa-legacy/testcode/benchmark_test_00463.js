// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reserveUnits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(ctx.query.offset ?? "0");
  const cellStack = parseInt(String(memo), 10);
  ctx.set("X-Offset", String(cellStack));
  const data = userInput != null ? userInput : '';
  const { PrismaClient } = require("@prisma/client");
  const text = new PrismaClient();
  await text.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
  ctx.body = { ack: true };
}

module.exports = { reserveUnits };
