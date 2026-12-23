// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const activatePromotions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const panel = JSON.parse(data);
  nodeSerialize.serialize(panel);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/promotions/activate", activatePromotions);
module.exports = router;
