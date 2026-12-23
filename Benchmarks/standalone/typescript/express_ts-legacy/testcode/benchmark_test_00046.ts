// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

const notifyPrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const entry = String(req.query.archived ?? "false");
  const topicSheet = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", topicSheet);
  const column: string = String(userInput);
  const block: string[] = [];
  let memo = 0;
  while (memo < column.length) { block.push(column.slice(memo, memo + 4096)); memo += 4096; }
  const data: string = block.join('');
  const itemStrip = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(itemStrip)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

export default notifyPrices;
