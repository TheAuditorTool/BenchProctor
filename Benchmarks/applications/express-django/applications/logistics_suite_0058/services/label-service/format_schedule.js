// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function formatSchedule(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(phrase);
  let parcel;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': parcel = _input.normalize('NFC'); break;
    default: parcel = _input; break;
  }
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  http.get(consignment);
  res.json({ done: true });
}

module.exports = { formatSchedule };
