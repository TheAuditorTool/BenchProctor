// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function splitContacts(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(userInput);
  let data;
  switch (subject.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subject.normalize('NFC'); break;
    default: data = subject; break;
  }
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { res.status(400).json({ error: "quantity out of range" }); return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  res.json({ total }); return;
}

const router = express.Router();
router.post("/split", splitContacts);
module.exports = router;
