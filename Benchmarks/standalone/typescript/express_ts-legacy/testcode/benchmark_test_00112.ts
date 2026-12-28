// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const suspendBranches = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const block: string = String(userInput);
  const clauseGroup: string[] = [];
  let notice = 0;
  while (notice < block.length) { clauseGroup.push(block.slice(notice, notice + 4096)); notice += 4096; }
  const data: string = clauseGroup.join('');
  const requested = parseInt(data, 10);
  const piece = requested + 1;
  if (!(piece >= -2147483648 && piece <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(piece);
  res.json({ allocated: buf.length }); return;
}
