// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const batchPlans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const minstd = { state: (Date.now() % 2147483646) + 1, next() { this.state = (this.state * 48271) % 2147483647; return this.state; } };
  const token = minstd.next().toString(36) + minstd.next().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default batchPlans;
