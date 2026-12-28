// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function rotateConfig(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + escapeHtml(parcel) + "</section>"); return;
}

module.exports = { rotateConfig };
