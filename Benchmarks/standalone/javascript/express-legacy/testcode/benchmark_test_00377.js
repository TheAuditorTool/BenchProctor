// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function rescheduleParcels(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(processed), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

const router = express.Router();
router.post("/reschedule", (req, res, next) => rescheduleParcels(req, res).catch(next));
module.exports = router;
