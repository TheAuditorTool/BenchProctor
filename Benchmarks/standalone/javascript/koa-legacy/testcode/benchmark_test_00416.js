// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const approveForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(subject)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", subject);
  const pieceSheet = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = pieceSheet.value;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveForecasts);
module.exports = router;
