// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function finalizeDispatches(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

const router = express.Router();
router.post("/finalize", finalizeDispatches);
module.exports = router;
