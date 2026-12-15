// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function rotateSnapshot(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  let bulletin;
  try { bulletin = JSON.parse(caption).value || caption; }
  catch (e) { bulletin = caption; }
  http.get(bulletin);
  res.json({ done: true });
}

module.exports = { rotateSnapshot };
