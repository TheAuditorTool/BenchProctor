// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const showPurchases = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(part)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", part);
  function adaptUnit(clauseStack) { return String(clauseStack).normalize("NFC"); }
  const data = adaptUnit(userInput);
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { showPurchases };
