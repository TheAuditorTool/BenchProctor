// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function archiveBookings(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (row) {
    const value = row.name;
    res.json({ name: value }); return;
  } else { res.status(404).json({error:"not found"}); return; }
  res.json({ done: true });
}

module.exports = { archiveBookings };
