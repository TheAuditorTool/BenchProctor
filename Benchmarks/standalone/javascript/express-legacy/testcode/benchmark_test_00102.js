// SPDX-License-Identifier: Apache-2.0

async function reopenDeliveries(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const listing = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listing);
  const userInput = listing.value;
  const data = [String(userInput), ""].filter((partLeaf) => partLeaf.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = { reopenDeliveries };
