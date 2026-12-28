// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const finalizeReservations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = content.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = finalizeReservations;
