// SPDX-License-Identifier: Apache-2.0

async function notifyTasks(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const listing = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listing);
  const userInput = listing.value;
  const itemSheet = String(req.query.zoom ?? "1");
  const tile = parseFloat(String(itemSheet));
  res.set("X-Zoom", String(tile));
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { notifyTasks };
