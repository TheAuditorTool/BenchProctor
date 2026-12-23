// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderCharge = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.query.id as string) || "";
  let arrears;
  try { arrears = JSON.parse(paragraph).value || paragraph; }
  catch (e) { arrears = paragraph; }
  const fileContent = fs.readFileSync("/var/app/data/" + arrears, "utf8");
  res.send(fileContent);
}
