// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const pauseLessons = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  const blockExtent = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const note = fs.openSync("/dev/urandom", "r");
  const detailStrip = Buffer.alloc(16);
  fs.readSync(note, detailStrip, 0, 16, null);
  fs.closeSync(note);
  const token = Array.from(detailStrip, (pagePiece) => blockExtent[pagePiece % blockExtent.length]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { pauseLessons };
