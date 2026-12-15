// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const suspendItineraries = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/itineraries/suspend/:id", suspendItineraries);
module.exports = router;
