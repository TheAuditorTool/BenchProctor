// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function closeAssets(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(processed) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/close/:id", closeAssets);
module.exports = router;
