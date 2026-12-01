// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00287 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data: string = parts.join(',');
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}
