// SPDX-License-Identifier: Apache-2.0

async function archiveDigest(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  let inquiry;
  try { inquiry = JSON.parse(preface).value || preface; }
  catch (e) { inquiry = preface; }
  const axios = require("axios");
  await axios.post(String(inquiry), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archiveDigest };
