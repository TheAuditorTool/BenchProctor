// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function extendSurveys(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function tidyGroup(cell) { return String(cell).normalize("NFC"); }
  const data = tidyGroup(userInput);
  const sentenceGroup = new Set(["config.json", "index.html", "readme.md"]);
  if (!sentenceGroup.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}

module.exports = (app) => {
  app.route("/surveys/extend").post(extendSurveys);
};
