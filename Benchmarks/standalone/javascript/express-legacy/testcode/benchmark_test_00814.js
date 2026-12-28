// SPDX-License-Identifier: Apache-2.0

async function extendReservations(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const panel = String(data);
  if (!panel.startsWith("/") || panel.startsWith("//") || panel.includes("\\") || /[\x00-\x20]/.test(panel)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(panel) }).end(); return;
}

module.exports = { extendReservations };
