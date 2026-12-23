// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");
const Router = require("@koa/router");

const restoreProposals = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = [];
  for (const outlineLine of String(userInput).split(',')) { if (outlineLine !== '') { listing.push(outlineLine); } }
  const data = listing.join(',');
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/proposals/restore", restoreProposals);
module.exports = router;
