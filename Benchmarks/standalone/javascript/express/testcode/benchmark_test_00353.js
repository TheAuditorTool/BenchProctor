// SPDX-License-Identifier: Apache-2.0

async function unlockItineraries(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(req.query.reference ?? "none");
  const sectionColumn = String(passage).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("reference " + sectionColumn);
  const data = String(userInput).replace(/\u0000/g, "");
  const pieceBatch = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(pieceBatch));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/itineraries/unlock").post(unlockItineraries);
};
