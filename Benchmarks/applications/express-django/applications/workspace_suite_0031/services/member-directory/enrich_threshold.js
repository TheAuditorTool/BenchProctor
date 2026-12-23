// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichThreshold(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const synopsis = String(caption).split("\n").reduce(function onInput(text, line, index) { return index === 0 ? line : text + "\n" + line; }, "");
  const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(synopsis));
  await fetch(String(snippet), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { enrichThreshold };
