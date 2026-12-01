// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const BenchmarkTest00294 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
