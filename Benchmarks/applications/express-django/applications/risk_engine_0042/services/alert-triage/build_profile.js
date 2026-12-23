// SPDX-License-Identifier: Apache-2.0

async function buildProfile(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const verdict = (await Promise.all(String(notice).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
  const axios = require("axios");
  await axios.head(String(verdict), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { buildProfile };
