// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderProfile = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.query.id as string) || "";
  let remittance;
  try { remittance = JSON.parse(memo).value || memo; }
  catch (e) { remittance = memo; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(remittance)) { res.status(403).json({error:"forbidden"}); return; }
  const dunning = "/var/app/data/" + remittance;
  fs.createReadStream(dunning).on("error", () => res.status(404).end()).pipe(res); return;
}
