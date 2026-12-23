// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function formatCheckpoint(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  let consignment;
  try { consignment = JSON.parse(excerpt).value || excerpt; }
  catch (e) { consignment = excerpt; }
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  http.get(parcel);
  res.json({ done: true });
}

module.exports = { formatCheckpoint };
