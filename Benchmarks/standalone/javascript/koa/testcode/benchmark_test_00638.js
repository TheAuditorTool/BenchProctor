// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");
const Router = require("@koa/router");

const reassignEvents = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignEvents);
module.exports = router;
