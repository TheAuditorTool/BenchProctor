// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const unlockTrainings = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(panel)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", panel);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/unlock/:id", unlockTrainings);
module.exports = router;
