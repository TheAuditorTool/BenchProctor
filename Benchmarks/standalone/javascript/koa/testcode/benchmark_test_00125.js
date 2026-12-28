// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

const suspendTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  function adaptStack(sentenceRecord) { return String(sentenceRecord).normalize("NFC"); }
  const data = adaptStack(userInput);
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { suspendTransfers };
