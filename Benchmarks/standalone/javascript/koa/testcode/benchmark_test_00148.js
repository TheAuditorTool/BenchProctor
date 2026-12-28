// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const cancelBatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(ctx.query.timezone ?? "UTC");
  const noteEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(block);
  if (!noteEntry.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const heading = noteEntry.data;
  ctx.set("X-Timezone", heading);
  const remark = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = remark.value;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/cancel", cancelBatches);
module.exports = router;
