// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichWebhook(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(wording)]]);
  const handshake = fields.get("value") ?? "";
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await fetch(String(footnote), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { enrichWebhook };
