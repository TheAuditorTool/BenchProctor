// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function approveDeposits(req, res) {
  const userInput = req.headers.accept || "";
  const partItem = [];
  const prepareLot = (pageLine) => { partItem.push(pageLine); };
  String(userInput).split("\n").forEach(prepareLot);
  const data = partItem.join("\n");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { approveDeposits };
