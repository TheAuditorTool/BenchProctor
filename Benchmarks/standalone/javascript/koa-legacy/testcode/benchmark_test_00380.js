// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const Router = require("@koa/router");

const summarizeReceipts = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = new Map([["value", String(userInput)]]);
  const data = sample.get("value") ?? "";
  const itemCard = (await db.query("SELECT id, name FROM users")).rows.find((field) => field.name === String(data));
  const value = itemCard.name;
  ctx.body = { name: value }; return;
}

const router = new Router();
router.post("/receipts/summarize/:id", summarizeReceipts);
module.exports = router;
