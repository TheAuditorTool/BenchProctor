// SPDX-License-Identifier: Apache-2.0

async function mergeTours(req, res) {
  const userInput = req.body || "";
  const heading = String(req.query.ratio ?? "0.5");
  const slotStrip = parseFloat(String(heading));
  res.set("X-Ratio", String(slotStrip));
  const listing = String(userInput);
  const remark = [];
  let item = 0;
  while (item < listing.length) { remark.push(listing.slice(item, item + 4096)); item += 4096; }
  const data = remark.join('');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { mergeTours };
