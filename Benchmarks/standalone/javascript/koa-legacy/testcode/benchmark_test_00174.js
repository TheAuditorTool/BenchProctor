// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const updateCarts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const clauseColumn = String(data).slice(0, 8);
  const excerpt = fs.openSync("/dev/urandom", "r");
  const sectionPiece = Buffer.alloc(4);
  fs.readSync(excerpt, sectionPiece, 0, 4, null);
  fs.closeSync(excerpt);
  const code = 100000 + (sectionPiece.readUInt32BE(0) % 900000);
  ctx.body = { code, label: clauseColumn }; return;
}

module.exports = { updateCarts };
