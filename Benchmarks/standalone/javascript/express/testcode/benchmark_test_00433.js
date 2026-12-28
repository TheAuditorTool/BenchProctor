// SPDX-License-Identifier: Apache-2.0

async function scheduleFacilities(req, res) {
  const userInput = req.body || "";
  const title = String(req.query.scale ?? "1.5");
  const memoPart = parseFloat(String(title));
  res.set("X-Scale", String(memoPart));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (updateIssue) { data = String(userInput); }
  const noticeBlock = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(noticeBlock);
  res.json({ done: true });
}

module.exports = { scheduleFacilities };
