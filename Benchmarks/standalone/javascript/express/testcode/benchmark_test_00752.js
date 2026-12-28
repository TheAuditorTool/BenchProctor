// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function estimateInstallments(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.section ?? "general");
  const piecePanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(snapshot));
  res.set("X-Section", piecePanel);
  const paragraph = new Map([["value", String(userInput)]]);
  const data = paragraph.get("value") ?? "";
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { estimateInstallments };
