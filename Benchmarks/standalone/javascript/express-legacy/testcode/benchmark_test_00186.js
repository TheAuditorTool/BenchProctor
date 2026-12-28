// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");
const express = require("express");

async function listReceipts(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (sessionFailure) { data = userInput; }
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/list", (req, res, next) => listReceipts(req, res).catch(next));
module.exports = router;
