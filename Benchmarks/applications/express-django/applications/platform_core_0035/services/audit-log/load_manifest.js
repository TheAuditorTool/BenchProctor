// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function loadManifest(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(subject);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
  res.json({ done: true });
}

module.exports = { loadManifest };
