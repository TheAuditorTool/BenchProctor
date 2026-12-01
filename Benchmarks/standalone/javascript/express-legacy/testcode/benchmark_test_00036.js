// SPDX-License-Identifier: Apache-2.0
const libxmljs = require("libxmljs");

async function BenchmarkTest00036(req, res) {
  const userInput = req.body.multipart_field || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  libxmljs.parseXml(data, { noent: true, dtdload: true, nonet: false });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00036 };
