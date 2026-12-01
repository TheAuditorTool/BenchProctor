// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00274 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  req.session.data = String(parsedNum);
  res.json({ accepted: true });
}
