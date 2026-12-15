// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function planCredits(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(processed) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan/:id", (req, res, next) => planCredits(req, res).catch(next));
module.exports = router;
