// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const updateAllocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quote = String(req.query.ratio ?? "0.5");
  const subjectBlock = parseFloat(String(quote));
  res.set("X-Ratio", String(subjectBlock));
  const panel: string = String(userInput);
  const block: string[] = [];
  let content = 0;
  while (content < panel.length) { block.push(panel.slice(content, content + 4096)); content += 4096; }
  const data: string = block.join('');
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

export default updateAllocations;
