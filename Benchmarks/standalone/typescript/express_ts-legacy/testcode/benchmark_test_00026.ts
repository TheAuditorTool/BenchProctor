// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const BenchmarkTest00026 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
