// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function formatProfile(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const montage = phrase != null ? phrase : '';
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + montage);
  res.json({ done: true });
}

module.exports = { formatProfile };
