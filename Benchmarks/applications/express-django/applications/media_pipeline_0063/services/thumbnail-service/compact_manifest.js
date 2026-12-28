// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactManifest(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const montage = String(snippet).replace(/\u0000/g, "");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}

module.exports = { compactManifest };
