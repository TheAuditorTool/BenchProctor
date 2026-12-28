// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function finalizeLoans(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.topic ?? "start");
  const stripField = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(sentence));
  res.set("X-Topic", stripField);
  const data = [String(userInput), ""].filter((notice) => notice.length > 0)[0] ?? "";
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { finalizeLoans };
