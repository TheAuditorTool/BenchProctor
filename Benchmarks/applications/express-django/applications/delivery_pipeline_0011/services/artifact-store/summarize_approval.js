// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function summarizeApproval(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const [phrase] = String(passage).split(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: phrase });
  res.send(page);
}

module.exports = { summarizeApproval };
