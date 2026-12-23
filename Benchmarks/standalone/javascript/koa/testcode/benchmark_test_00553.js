// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const finalizeMenus = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = piece;
  const segmentBlock = fs.openSync("/dev/urandom", "r");
  const fragment = Buffer.alloc(16);
  fs.readSync(segmentBlock, fragment, 0, 16, null);
  fs.closeSync(segmentBlock);
  const token = fragment.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { finalizeMenus };
