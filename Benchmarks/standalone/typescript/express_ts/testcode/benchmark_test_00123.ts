// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const BenchmarkTest00123 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const token = crypto.randomUUID() + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}
