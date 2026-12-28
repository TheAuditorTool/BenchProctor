// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const archiveSurveys = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = [];
  const presentPanel = (contentItem) => { text.push(contentItem); };
  String(userInput).split("\n").forEach(presentPanel);
  const data = text.join("\n");
  crypto.createHash("blake2b512").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { archiveSurveys };
