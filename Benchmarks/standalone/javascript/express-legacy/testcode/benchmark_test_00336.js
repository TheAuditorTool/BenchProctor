// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reassignParcels(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = new Map([["value", String(userInput)]]);
  const data = snapshot.get("value") ?? "";
  const textRow = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = textRow;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { reassignParcels };
