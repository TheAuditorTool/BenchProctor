// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeBookings(req, res) {
  const userInput = req.body || "";
  const slot = String(req.query.channel ?? "web");
  const snapshotLeaf = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: item, value: remark } = snapshotLeaf.validate(slot);
  if (item) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", remark);
  const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = listing.value;
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { mergeBookings };
