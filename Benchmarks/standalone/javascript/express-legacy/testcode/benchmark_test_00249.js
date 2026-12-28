// SPDX-License-Identifier: Apache-2.0

async function confirmDonations(req, res) {
  const userInput = req.params.id || "";
  const subtitleParam = String(req.query.subtitle ?? "");
  if (subtitleParam) {
    const subtitleProcessed = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + subtitleProcessed + "</p>"); return;
  }
  const data = `${userInput}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { confirmDonations };
