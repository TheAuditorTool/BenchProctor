// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const updatePatients = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(ctx.query.timezone ?? "UTC");
  const pieceStack = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(card);
  if (!pieceStack.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const note = pieceStack.data;
  ctx.set("X-Timezone", note);
  const extentLeaf = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = extentLeaf.value;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const sampleLeaf = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(sampleLeaf + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/patients/update", updatePatients);
module.exports = router;
