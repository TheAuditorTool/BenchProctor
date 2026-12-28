// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const notifyGuests = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(ctx.query.archived ?? "false");
  const clauseRow = ["true", "1", "yes", "on"].includes(String(subject).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", clauseRow);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(userInput) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/notify/:id", notifyGuests);
module.exports = router;
