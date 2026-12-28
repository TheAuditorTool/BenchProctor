// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const restoreProducts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = [];
  const regroupPiece = (recordCard) => { sample.push(recordCard); };
  String(userInput).split("\n").forEach(regroupPiece);
  const data = sample.join("\n");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { restoreProducts };
