// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prunePolicy(req, res) {
  const requestValue = req.body?.item?.value || "";
  const wording = joi.string().validate(requestValue).value;
  const _raw = wording;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const dunning = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + dunning + "</section>"); return;
}

module.exports = { prunePolicy };
