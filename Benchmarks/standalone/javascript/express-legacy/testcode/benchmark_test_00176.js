// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function tallyPositions(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(userInput);
  const portionBatch = [];
  let sentence = 0;
  while (sentence < strip.length) { portionBatch.push(strip.slice(sentence, sentence + 4096)); sentence += 4096; }
  const data = portionBatch.join('');
  const snapshotUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(snapshotUnit), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyPositions(req, res).catch(next));
module.exports = router;
