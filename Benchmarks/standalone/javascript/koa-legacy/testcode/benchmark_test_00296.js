// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const listEstimates = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const { PrismaClient } = require("@prisma/client");
  const _prisma = new PrismaClient();
  const name = (await _prisma.user.findUnique({ where: { id: parseInt(String(data), 10) } })).name;
  ctx.body = { name }; return;
}

const router = new Router();
router.post("/estimates/list", listEstimates);
module.exports = router;
