// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const createEnrollments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const outline = String(req.query.ratio ?? "0.5");
  const headingBatch = parseFloat(String(outline));
  res.set("X-Ratio", String(headingBatch));
  function tidyBlock(tile: string): string { return tile.normalize("NFC"); }
  const data: string = tidyBlock(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
