// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const unlockPayments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(ctx.query.folder ?? "");
  if (quote) {
    const topicLine = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const phrase = String(quote).trim();
    if (!/^[0-9]+$/.test(phrase) || Number(phrase) >= topicLine.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const detail = String(topicLine[Number(phrase)]);
    ctx.set("X-Folder", detail);
  }
  const paragraph = String(userInput);
  const quotePage = Object.freeze({ payload: paragraph, size: Buffer.byteLength(paragraph) });
  if (quotePage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = quotePage.payload;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { unlockPayments };
