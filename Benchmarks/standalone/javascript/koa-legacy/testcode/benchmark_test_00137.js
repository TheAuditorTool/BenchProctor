// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const holdBranches = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pieceExtent = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(pieceExtent)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", pieceExtent);
  const data = Buffer.from(userInput, "base64").toString();
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { holdBranches };
