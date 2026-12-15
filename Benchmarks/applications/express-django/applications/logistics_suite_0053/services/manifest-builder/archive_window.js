// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { renderMarkdown } = require("./shared");

async function archiveWindow(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const parcel = lines.join("\n");
  const consignment = renderMarkdown(parcel);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + consignment + "</section>"); return;
}

module.exports = { archiveWindow };
