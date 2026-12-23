// SPDX-License-Identifier: Apache-2.0

async function reassignCollections(req, res) {
  const userInput = req.query.id || "";
  const sample = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sample.value;
  let listingBlock = (Date.now() % 2147483646) + 1;
  const resolveLeaf = () => { listingBlock = (listingBlock * 48271) % 2147483647; return listingBlock; };
  const token = resolveLeaf().toString(36) + resolveLeaf().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = reassignCollections;
