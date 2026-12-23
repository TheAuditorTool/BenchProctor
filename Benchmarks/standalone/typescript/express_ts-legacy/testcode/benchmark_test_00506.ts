// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

const cancelWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const extent = zod.z.string().safeParse(requestValue);
  const userInput = extent.success ? extent.data : requestValue;
  const cellUnit = new Map([["value", String(userInput)]]);
  const data = cellUnit.get("value") ?? "";
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}

export default cancelWorkorders;
