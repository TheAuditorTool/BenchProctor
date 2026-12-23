// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const batchTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const strip = String(req.query.ratio ?? "0.5");
  const snapshotRecord = parseFloat(String(strip));
  res.set("X-Ratio", String(snapshotRecord));
  function unfoldColumn(outline: string): string { return outline.normalize("NFC"); }
  const data: string = unfoldColumn(userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
