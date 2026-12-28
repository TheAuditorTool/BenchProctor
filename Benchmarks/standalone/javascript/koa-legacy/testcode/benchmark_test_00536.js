// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const pinDepartments = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = [];
  const reworkTile = (cellPiece) => { record.push(cellPiece); };
  String(userInput).split("\n").forEach(reworkTile);
  const data = record.join("\n");
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { pinDepartments };
