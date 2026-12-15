// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rotateStock(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const summary = joi.string().validate(requestValue).value;
  let restock;
  try { restock = JSON.parse(summary).value || summary; }
  catch (e) { restock = summary; }
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { rotateStock };
