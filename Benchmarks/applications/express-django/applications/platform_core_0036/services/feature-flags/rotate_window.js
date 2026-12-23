// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotateWindow(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const _obj = { payload: blurb };
  const _field = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const handshake = _obj[_field];
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { rotateWindow };
