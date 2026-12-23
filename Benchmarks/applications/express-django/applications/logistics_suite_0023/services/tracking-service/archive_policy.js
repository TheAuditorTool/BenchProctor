// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archivePolicy(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = Buffer.from(caption, "base64").toString();
  const consignment = parcel.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + consignment + "</div>");
}

module.exports = { archivePolicy };
