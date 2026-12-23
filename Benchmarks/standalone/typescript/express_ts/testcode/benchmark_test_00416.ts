// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const tallyFacilities = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const entry = zod.z.string().safeParse(requestValue);
  const userInput = entry.success ? entry.data : requestValue;
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}
