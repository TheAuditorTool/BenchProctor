// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichRelease(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const blurb = tokens.join(' ');
  await fetch(String(blurb), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { enrichRelease };
