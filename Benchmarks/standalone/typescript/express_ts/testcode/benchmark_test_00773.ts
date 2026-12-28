// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const confirmPositions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const column = String(userInput);
  let data;
  switch (column.startsWith('{') ? 'json' : 'text') {
    case 'json': data = column.normalize('NFC'); break;
    default: data = column; break;
  }
  const blockRow = parseFloat(String(data));
  vm.runInNewContext(String(blockRow), { Math });
  res.json({ accepted: true });
}
