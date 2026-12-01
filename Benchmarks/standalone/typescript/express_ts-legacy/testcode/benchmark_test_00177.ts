// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00177 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  res.location(String(data)).sendStatus(303); return;
}
