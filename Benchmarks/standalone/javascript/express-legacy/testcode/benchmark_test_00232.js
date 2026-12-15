// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");
const express = require("express");

async function trackBalances(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", (req, res, next) => trackBalances(req, res).catch(next));
module.exports = router;
