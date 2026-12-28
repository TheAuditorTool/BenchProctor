// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

const rankRegistrations = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noteParam = String(ctx.query.note ?? "");
  if (noteParam) {
    const memo = noteParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + memo + "</p>"; return;
  }
  const sampleRow = userInput;
  const data = (sampleRow && sampleRow.length > 0) ? sampleRow : 'default';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

module.exports = { rankRegistrations };
