// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import lodash from "lodash";

export const BenchmarkTest00234 = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const formData = Object.freeze({ payload: userInput });
  const data = formData.payload;
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
