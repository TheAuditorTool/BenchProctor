// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  let arrears;
  try { arrears = JSON.parse(snippet).value || snippet; }
  catch (e) { arrears = snippet; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(arrears)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + arrears;
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}
