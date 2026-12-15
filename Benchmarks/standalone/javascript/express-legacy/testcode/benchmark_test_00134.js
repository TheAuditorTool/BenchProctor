// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function confirmBudgets(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const recordCount = parseInt(String(data), 10);
  const tableBytes = (recordCount * 64) >>> 0;
  if (tableBytes !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(tableBytes);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = (app) => {
  app.route("/budgets/confirm").post((req, res, next) => confirmBudgets(req, res).catch(next));
};
