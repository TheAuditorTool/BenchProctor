// SPDX-License-Identifier: Apache-2.0

const mergeReservations = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(topic)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", topic);
  const headingStack = userInput;
  const data = (headingStack && headingStack.length > 0) ? headingStack : 'default';
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { mergeReservations };
