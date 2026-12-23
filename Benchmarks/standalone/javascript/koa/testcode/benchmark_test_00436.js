// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const restoreSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const fragment = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const phraseExtent = fs.openSync("/dev/urandom", "r");
  const block = Buffer.alloc(16);
  fs.readSync(phraseExtent, block, 0, 16, null);
  fs.closeSync(phraseExtent);
  const token = Array.from(block, (posting) => fragment[posting % fragment.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { restoreSubscriptions };
