// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const { renderMarkdown } = require("./shared");

const reserveLeads = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile = String(ctx.query.headline ?? "");
  if (tile) {
    const sectionPanel = renderMarkdown(tile);
    ctx.body = "<p>" + sectionPanel + "</p>"; return;
  }
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { reserveLeads };
