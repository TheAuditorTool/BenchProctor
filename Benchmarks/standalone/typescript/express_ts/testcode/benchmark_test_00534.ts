// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const rankPledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const data = String(userInput).split(",").map((heading) => heading.trim()).join(",");
  const blockLine = parseFloat(String(data));
  vm.runInThisContext(String(blockLine));
  res.json({ accepted: true });
}
