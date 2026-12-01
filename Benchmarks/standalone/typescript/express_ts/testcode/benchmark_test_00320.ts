// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00320 = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body?.variables?.input) as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.location(String(data)).sendStatus(303); return;
}
