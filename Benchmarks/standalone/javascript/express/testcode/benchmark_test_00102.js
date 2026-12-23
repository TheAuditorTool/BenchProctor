// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function planProjects(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.ratio ?? "0.5");
  const sampleColumn = parseFloat(String(portion));
  res.set("X-Ratio", String(sampleColumn));
  const [data] = String(userInput).split(',');
  const panel = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(panel));
  res.json({ done: true });
}

module.exports = { planProjects };
