// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const batchPromotions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.expanded ?? "true");
  const noticeExtent = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", noticeExtent);
  const summary = [];
  const regroupPiece = (notice) => { summary.push(notice); };
  String(userInput).split("\n").forEach(regroupPiece);
  const data = summary.join("\n");
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/promotions/batch", batchPromotions);
module.exports = router;
