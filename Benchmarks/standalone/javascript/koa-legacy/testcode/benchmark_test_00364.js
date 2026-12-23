// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const estimateCarts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
  const paragraphRow = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.session.data = String(paragraphRow);
  ctx.body = { ack: true };
}

module.exports = { estimateCarts };
