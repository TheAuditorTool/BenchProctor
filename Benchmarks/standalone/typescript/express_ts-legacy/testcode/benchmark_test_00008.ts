// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const approvePartners = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const label = String(userInput).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  res.json({ code, label }); return;
}
