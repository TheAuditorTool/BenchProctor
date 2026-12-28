// SPDX-License-Identifier: Apache-2.0

const duplicateProposals = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const caption = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(caption);
  const userInput = caption.value;
  const subjectPiece = [];
  const composePart = (row) => { subjectPiece.push(row); };
  String(userInput).split("\n").forEach(composePart);
  const data = subjectPiece.join("\n");
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { duplicateProposals };
