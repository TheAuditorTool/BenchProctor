// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const pauseFulfillments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  function assembleRow(note) { return String(note).normalize("NFC"); }
  const data = assembleRow(userInput);
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { pauseFulfillments };
