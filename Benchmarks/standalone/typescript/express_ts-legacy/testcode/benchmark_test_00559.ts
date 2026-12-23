// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const extendProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const chunkRecord: string = String(userInput);
  const extent: string[] = [];
  let phrase = 0;
  while (phrase < chunkRecord.length) { extent.push(chunkRecord.slice(phrase, phrase + 4096)); phrase += 4096; }
  const data: string = extent.join('');
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  res.json({ accepted: true });
}
