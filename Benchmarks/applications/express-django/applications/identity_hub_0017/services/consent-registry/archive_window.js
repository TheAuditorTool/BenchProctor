// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveWindow(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const persona = Buffer.from(notice, "base64").toString();
  const subject = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
  res.send(page);
}

module.exports = { archiveWindow };
