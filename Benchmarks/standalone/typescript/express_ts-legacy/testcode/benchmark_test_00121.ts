// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const pauseInstallments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const extent = String(userInput);
  let data;
  switch (extent.startsWith('{') ? 'json' : 'text') {
    case 'json': data = extent.normalize('NFC'); break;
    default: data = extent; break;
  }
  const checkedPath = path.normalize(data);
  fs.unlinkSync("/var/app/data/" + checkedPath);
  res.json({ accepted: true });
}
