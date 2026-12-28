// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function pruneSummary(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const byline = String(transcript).split(/[ \t]+/).join(" ");
  net.connect(80, new URL(String(byline)).hostname);
  res.json({ done: true });
}

module.exports = { pruneSummary };
