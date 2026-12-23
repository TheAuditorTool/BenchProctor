// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const splitDeliveries = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const paragraph = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!paragraph.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const panelUnit = paragraph.data;
  childProcess.spawn("echo " + panelUnit, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { splitDeliveries };
