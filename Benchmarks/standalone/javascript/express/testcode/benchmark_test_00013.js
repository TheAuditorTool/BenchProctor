// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function publishUnits(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

const router = express.Router();
router.post("/publish", publishUnits);
module.exports = router;
