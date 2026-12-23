// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const createBadges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const notice = String(req.query.label ?? "daily");
  const stripField = childProcess.execFileSync("echo", [notice]).toString().trim();
  res.set("X-Label", stripField);
  const strip = String(userInput).split(',').filter((card) => card.length > 0);
  const data = strip.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}
