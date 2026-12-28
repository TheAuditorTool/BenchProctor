// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function formatSupplier(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const backorder = lines.join("\n");
  fs.createReadStream("/var/app/data/" + backorder).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { formatSupplier };
