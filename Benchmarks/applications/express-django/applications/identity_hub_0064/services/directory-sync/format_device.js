// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function formatDevice(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const persona = lines.join("\n");
  const excerpt = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: excerpt });
  res.send(page);
}

module.exports = { formatDevice };
