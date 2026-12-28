// SPDX-License-Identifier: Apache-2.0

async function confirmPartners(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.send(String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = confirmPartners;
