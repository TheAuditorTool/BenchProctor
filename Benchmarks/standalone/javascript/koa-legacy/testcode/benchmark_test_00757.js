// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const priceReservations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(summary)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", summary);
  const elementUnit = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = elementUnit.value;
  const extent = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!extent.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const subject = extent.data;
  const cell = String(subject);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { priceReservations };
