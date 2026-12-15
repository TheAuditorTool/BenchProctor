// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function trackStores(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.location(String(data)).sendStatus(303); return;
}

const router = express.Router();
router.post("/track", trackStores);
module.exports = router;
