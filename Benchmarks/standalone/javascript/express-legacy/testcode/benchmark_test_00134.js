// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function publishFulfillments(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const extent = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const cellItem = extent.get(String(userInput));
  if (!cellItem) { res.status(404).json({ error: "unknown plan" }); return; }
  const { quota: note } = cellItem;
  res.json({ quota: note }); return;
}

module.exports = { publishFulfillments };
