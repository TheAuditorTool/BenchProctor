// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const transferRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const portionPanel = parseFloat(String(data));
  vm.runInNewContext(String(portionPanel), { Math });
  res.json({ accepted: true });
}
