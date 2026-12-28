// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const tallyLeases = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const chunkCard = String(data).slice(0, 8);
  const tileExtent = crypto.getRandomValues(new Uint8Array(4));
  const columnLine = Buffer.from(tileExtent);
  const code = 100000 + (columnLine.readUInt32BE(0) % 900000);
  ctx.body = { code, label: chunkCard }; return;
}

const router = new Router();
router.post("/leases/tally", tallyLeases);
module.exports = router;
