// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00120 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const minstd = { state: (Date.now() % 2147483646) + 1, next() { this.state = (this.state * 48271) % 2147483647; return this.state; } };
  const token = minstd.next().toString(36) + minstd.next().toString(36) + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}
