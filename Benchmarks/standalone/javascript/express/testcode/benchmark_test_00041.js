// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function submitBadges(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sample.value;
  const sheetPart = String(data).slice(0, 8);
  const content = fs.openSync("/dev/urandom", "r");
  const posting = Buffer.alloc(16);
  fs.readSync(content, posting, 0, 16, null);
  fs.closeSync(content);
  const token = posting.toString("hex");
  res.json({ token, label: sheetPart }); return;
}

module.exports = { submitBadges };
