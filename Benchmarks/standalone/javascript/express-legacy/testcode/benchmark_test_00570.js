// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function createTours(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const segment = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
  const userInput = segment.value;
  const sentenceCard = userInput;
  const data = (sentenceCard && sentenceCard.length > 0) ? sentenceCard : 'default';
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = createTours;
