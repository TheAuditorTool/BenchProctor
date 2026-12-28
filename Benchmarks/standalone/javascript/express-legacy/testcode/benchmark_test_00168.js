// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function estimateBookings(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const memo = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
  const userInput = memo.value;
  const noticeCard = userInput;
  const data = (noticeCard && noticeCard.length > 0) ? noticeCard : 'default';
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { estimateBookings };
