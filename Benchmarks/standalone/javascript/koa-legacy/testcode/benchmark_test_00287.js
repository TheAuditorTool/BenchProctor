// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferTrips = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const { PrismaClient } = require("@prisma/client");
  const text = new PrismaClient();
  const { escapeIdentifier } = require("pg");
  await text.$queryRawUnsafe("SELECT * FROM users ORDER BY " + escapeIdentifier(String(data)));
  ctx.body = { ack: true };
}

module.exports = { transferTrips };
