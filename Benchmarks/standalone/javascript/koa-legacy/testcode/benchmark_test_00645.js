// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const publishWorkorders = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const { PrismaClient } = require("@prisma/client");
  const portion = new PrismaClient();
  await portion.$queryRawUnsafe("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishWorkorders);
module.exports = router;
