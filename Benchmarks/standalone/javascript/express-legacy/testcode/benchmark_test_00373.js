// SPDX-License-Identifier: Apache-2.0

async function trackSubscriptions(req, res) {
  const userInput = req.body || "";
  const gatherGroup = (panel) => String(panel).trim();
  const data = gatherGroup(userInput);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

module.exports = { trackSubscriptions };
