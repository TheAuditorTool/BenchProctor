// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function createBudgets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const listing = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listing);
  const userInput = listing.value;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = renderMarkdown(noteParam);
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const slotRecord = userInput;
  const data = (slotRecord && slotRecord.length > 0) ? slotRecord : 'default';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { createBudgets };
