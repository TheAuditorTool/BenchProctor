// SPDX-License-Identifier: Apache-2.0

async function estimateFulfillments(req, res) {
  const userInput = req.params.id || "";
  const data = `${userInput}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { estimateFulfillments };
