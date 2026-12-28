// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

const reassignOrders = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = outline.value;
  const checkedPath = path.normalize(data);
  ctx.body = fs.createReadStream("/var/app/data/" + checkedPath);
}

module.exports = { reassignOrders };
