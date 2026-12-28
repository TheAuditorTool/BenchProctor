// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function listProducts(req, res) {
  const requestValue = req.params.id || "";
  const listing = zod.z.string().safeParse(requestValue);
  const userInput = listing.success ? listing.data : requestValue;
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/list/:id", (req, res, next) => listProducts(req, res).catch(next));
module.exports = router;
