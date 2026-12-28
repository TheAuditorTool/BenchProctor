// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const summarizePurchases = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  const caption = String(ctx.query.city ?? "none");
  const { PrismaClient } = require("@prisma/client");
  const chunkCard = new PrismaClient();
  const clause = await chunkCard.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", caption);
  ctx.set("X-City", Object.keys(clause ?? {}).length > 0 ? "listed" : "new");
  await chunkCard.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizePurchases);
module.exports = router;
