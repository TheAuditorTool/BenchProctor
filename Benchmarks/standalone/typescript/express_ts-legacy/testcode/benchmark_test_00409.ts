// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const suspendSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const memo: string = String(userInput);
  const postingLine: string[] = [];
  let piece = 0;
  while (piece < memo.length) { postingLine.push(memo.slice(piece, piece + 4096)); piece += 4096; }
  const data: string = postingLine.join('');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  res.json({ accepted: true });
}
