// SPDX-License-Identifier: Apache-2.0

async function reschedulePledges(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.topic ?? "start");
  const fragmentLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(row));
  res.set("X-Topic", fragmentLine);
  const block = String(userInput).split(',').filter((caption) => caption.length > 0);
  const data = block.join(' ');
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { reschedulePledges };
