// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockRosters = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const chunkLeaf = new URLSearchParams(String(data)).get("token");
  if (chunkLeaf === null) { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  const token = chunkLeaf.trim();
  ctx.body = { token }; return;
}

module.exports = { lockRosters };
