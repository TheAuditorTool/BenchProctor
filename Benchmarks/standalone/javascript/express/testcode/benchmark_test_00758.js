// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");
const express = require("express");

async function closeExpenses(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  http.get(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", closeExpenses);
module.exports = router;
