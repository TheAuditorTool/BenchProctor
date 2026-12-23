// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const createGrants = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const fragment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = fragment;
  const sentenceTile = crypto.getRandomValues(new Uint8Array(16));
  const block = Buffer.from(sentenceTile);
  const token = block.toString("hex");
  ctx.body = { token, label: String(data) };
}

const router = new Router();
router.post("/create", createGrants);
module.exports = router;
