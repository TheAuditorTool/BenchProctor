// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function annotateStock(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const restock = caption != null ? caption : '';
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { annotateStock };
