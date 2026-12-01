// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00095 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  res.location(String(data)).sendStatus(303); return;
}
