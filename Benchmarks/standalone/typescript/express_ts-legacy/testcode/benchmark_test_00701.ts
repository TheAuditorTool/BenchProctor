// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const submitPickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const quote = String(req.query.ratio ?? "0.5");
  const sheetItem = parseFloat(String(quote));
  res.set("X-Ratio", String(sheetItem));
  const posting: string = String(userInput);
  const content: string[] = [];
  let field = 0;
  while (field < posting.length) { content.push(posting.slice(field, field + 4096)); field += 4096; }
  const data: string = content.join('');
  const snapshotBlock = parseFloat(String(data));
  process.stderr.write("user action: " + String(snapshotBlock) + "\n");
  res.json({ accepted: true });
}
