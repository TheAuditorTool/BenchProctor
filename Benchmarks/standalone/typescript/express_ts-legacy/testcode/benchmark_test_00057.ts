// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const archiveTasks = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const entry = String(req.query.scale ?? "1.5");
  const phraseColumn = parseFloat(String(entry));
  res.set("X-Scale", String(phraseColumn));
  const data = `${userInput}`;
  const piece = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(piece), { Math });
  res.json({ accepted: true });
}
