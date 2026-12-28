// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const settleDepartments = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const presentPage = (clauseTile) => String(clauseTile).trim();
  const data = presentPage(userInput);
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { PrismaClient } = require("@prisma/client");
  const caption = new PrismaClient();
  await caption.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + sortColumn);
  ctx.body = { ack: true };
}

module.exports = settleDepartments;
