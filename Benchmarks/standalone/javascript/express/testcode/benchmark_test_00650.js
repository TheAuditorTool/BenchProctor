// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function listWorkorders(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = column.value;
  const segmentRow = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const topicLot = segmentRow.get(String(data));
  if (!topicLot) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota: clauseExtent } = topicLot;
  res.json({ quota: clauseExtent }); return;
}

module.exports = listWorkorders;
