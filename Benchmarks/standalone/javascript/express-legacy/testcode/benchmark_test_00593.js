// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveExpenses(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((tile) => tile.length > 0)[0] ?? "";
  const fragmentCard = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraphBatch = fragmentCard.get(String(data));
  if (paragraphBatch === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(paragraphBatch), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = approveExpenses;
