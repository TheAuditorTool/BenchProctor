// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function archiveBundle(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(passage);
  let heading;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': heading = _input.normalize('NFC'); break;
    default: heading = _input; break;
  }
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
  http.get(excerpt);
  res.json({ done: true });
}

module.exports = { archiveBundle };
