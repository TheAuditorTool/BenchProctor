// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const pauseCollections = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = userInput;
  const data = (chunk && chunk.length > 0) ? chunk : 'default';
  if (!/[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/collections/pause", pauseCollections);
module.exports = router;
