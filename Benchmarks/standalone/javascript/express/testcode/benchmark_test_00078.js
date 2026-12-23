// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function reopenEstimates(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const phrase = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(phrase);
  const userInput = phrase.value;
  const chunkPart = String(req.query.note ?? "");
  if (chunkPart) {
    const column = renderMarkdown(chunkPart);
    res.send("<p>" + column + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const processed = isoDompurify.sanitize(String(data));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { reopenEstimates };
