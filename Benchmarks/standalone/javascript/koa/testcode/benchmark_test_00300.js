// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const summarizeTeams = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topicPage = [];
  topicPage.push(String(userInput));
  const data = topicPage.join("");
  const requested = parseInt(data, 10);
  const itemUnit = (requested + 1) | 0;
  if (itemUnit !== requested + 1) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(itemUnit);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/summarize", summarizeTeams);
module.exports = router;
