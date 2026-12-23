// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const pinTasks = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((sheet) => sheet.trim()).join(",");
  const remarkExtent = String(data);
  if (!remarkExtent.startsWith("/") || remarkExtent.startsWith("//") || remarkExtent.includes("\\") || /[\x00-\x20]/.test(remarkExtent)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.append("Refresh", "0; url=" + String(remarkExtent));
  ctx.status = 200;
}

module.exports = { pinTasks };
