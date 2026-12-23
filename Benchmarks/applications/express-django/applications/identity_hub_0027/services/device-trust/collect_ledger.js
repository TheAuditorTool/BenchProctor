// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function collectLedger(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const persona = trim(subtitle);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: persona });
  res.send(page);
}

module.exports = { collectLedger };
