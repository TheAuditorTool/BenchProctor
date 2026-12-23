// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const reopenTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const data = String(userInput).split(",").map((heading) => heading.trim()).join(",");
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
