// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const BenchmarkTest00062 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}
