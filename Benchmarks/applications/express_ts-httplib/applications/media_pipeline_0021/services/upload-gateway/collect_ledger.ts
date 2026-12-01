// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.host as string) || "";
  let montage;
  try { montage = JSON.parse(citation).value || citation; }
  catch (e) { montage = citation; }
  const fileContent = fs.readFileSync("/var/app/data/" + montage, "utf8");
  res.send(fileContent);
}
