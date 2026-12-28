// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");

const prioritizeAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const stripUnit = [];
  const composePiece = (text) => { stripUnit.push(text); };
  String(userInput).split("\n").forEach(composePiece);
  const data = stripUnit.join("\n");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

module.exports = { prioritizeAppointments };
