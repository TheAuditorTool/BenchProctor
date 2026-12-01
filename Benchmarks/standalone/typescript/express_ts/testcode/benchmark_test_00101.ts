// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00101 = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body?.variables?.input) as string) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
