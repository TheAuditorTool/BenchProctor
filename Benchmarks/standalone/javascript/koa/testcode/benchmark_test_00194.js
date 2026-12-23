// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const summarizeEnrollments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const posting = String(data).slice(0, 8);
  const detailBlock = crypto.randomBytes(16);
  ctx.body = { token: Buffer.from(detailBlock).toString("hex"), label: posting }; return;
}

const router = new Router();
router.post("/enrollments/summarize", summarizeEnrollments);
module.exports = router;
