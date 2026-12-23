// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function updateAssets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const segmentLine = String(req.query.note ?? "");
  if (segmentLine) {
    const column = renderMarkdown(segmentLine);
    res.send("<p>" + column + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { updateAssets };
