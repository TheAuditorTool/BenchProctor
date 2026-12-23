// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function pinClaims(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const sample = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sample);
  const userInput = sample.value;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = renderMarkdown(noteParam);
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const segmentColumn = userInput;
  const data = (segmentColumn && segmentColumn.length > 0) ? segmentColumn : 'default';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { pinClaims };
