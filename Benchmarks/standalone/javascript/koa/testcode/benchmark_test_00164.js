// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const publishStores = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.appendFileSync("report.csv", processed + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { publishStores };
