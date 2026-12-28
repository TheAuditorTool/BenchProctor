// SPDX-License-Identifier: Apache-2.0

async function reopenTickets(req, res) {
  const userInput = req.body.multipart_field || "";
  const excerpt = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(excerpt)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", excerpt);
  const sheetPanel = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sheetPanel.value;
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { reopenTickets };
