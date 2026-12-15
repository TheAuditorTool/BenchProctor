// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function estimateAppointments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(renderMarkdown(caption)); return; }
  const data = `${userInput}`;
  const processed = renderMarkdown(data);
  res.send("<div>" + processed + "</div>");
}

module.exports = { estimateAppointments };
