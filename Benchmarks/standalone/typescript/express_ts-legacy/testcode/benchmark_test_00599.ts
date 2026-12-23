// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const finalizeWarranties = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const sheet = String(req.query.label ?? "daily");
  const cellUnit = childProcess.execFileSync("echo", [sheet]).toString().trim();
  res.set("X-Label", cellUnit);
  const notice = String(userInput).split(',').filter((strip) => strip.length > 0);
  const data = notice.join(' ');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}
