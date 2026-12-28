// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function splitPrices(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.status(302).set("Location", String(data)).end(); return;
}

const router = express.Router();
router.post("/split", splitPrices);
module.exports = router;
