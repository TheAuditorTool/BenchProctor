// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import lodash from "lodash";

export const reviewTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}
