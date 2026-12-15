// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeThreshold(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = String(notice).split(/[ \t]+/).join(" ");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(gauge).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

module.exports = { summarizeThreshold };
