// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function createTenants(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const rowColumn = String(req.query.ratio ?? "0.5");
  const columnPiece = parseFloat(String(rowColumn));
  res.set("X-Ratio", String(columnPiece));
  const data = `${userInput}`;
  const fragmentPage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(fragmentPage)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { createTenants };
