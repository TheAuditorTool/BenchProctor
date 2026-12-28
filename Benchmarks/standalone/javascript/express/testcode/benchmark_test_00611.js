// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function listTours(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(req.query.city ?? "none");
  const memoPart = /^[=+\-@\t\r]/.test(String(strip)) ? "'" + String(strip) : String(strip);
  const field = '"' + memoPart.replace(/"/g, '""') + '"';
  const summary = [field, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", summary + "\n");
  const snapshot = new Map([["value", String(userInput)]]);
  const data = snapshot.get("value") ?? "";
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tours/list").post(listTours);
};
