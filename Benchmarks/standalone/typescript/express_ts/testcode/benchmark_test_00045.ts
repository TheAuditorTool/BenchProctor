// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00045 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  JSON.parse(data);
  res.json({ accepted: true });
}
