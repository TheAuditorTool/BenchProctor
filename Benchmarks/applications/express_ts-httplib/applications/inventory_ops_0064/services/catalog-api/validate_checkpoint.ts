// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const caption = process.env.INVENTORY_INPUT_0064 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const restock: string = normalize(caption);
  if (!["ls", "cat", "date", "whoami"].includes(restock)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
