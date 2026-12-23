// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const splitProducts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const subject = [];
  const collectLine = (contentItem) => { subject.push(contentItem); };
  String(userInput).split("\n").forEach(collectLine);
  const data = subject.join("\n");
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/products/split", splitProducts);
module.exports = router;
