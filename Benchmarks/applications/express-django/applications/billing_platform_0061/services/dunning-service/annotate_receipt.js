// SPDX-License-Identifier: Apache-2.0

async function annotateReceipt(req, res) {
  const footnote = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const fields = new Map([["value", String(footnote)]]);
  const remittance = fields.get("value") ?? "";
  const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await fetch(String(arrears), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { annotateReceipt };
