// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reassignRegistrations(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const requested = parseInt(data, 10);
  const subjectExtent = (requested + 1) | 0;
  if (subjectExtent !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(subjectExtent);
  res.json({ allocated: buf.length }); return;
}

module.exports = { reassignRegistrations };
