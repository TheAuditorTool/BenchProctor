// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewPickups(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = section.value;
  const piecePanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(piecePanel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { reviewPickups };
