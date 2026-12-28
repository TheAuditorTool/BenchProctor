// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function verifyRecord(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(subject) });
  const parcel = options.value;
  fs.writeFileSync("/var/uploads/" + parcel, "data");
  res.json({ done: true });
}

module.exports = { verifyRecord };
