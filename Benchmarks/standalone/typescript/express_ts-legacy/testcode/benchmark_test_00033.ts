// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const rescheduleSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.zone ?? "UTC");
  const listingExtent = childProcess.execFileSync("echo", [sample]).toString().trim();
  res.set("X-Zone", listingExtent);
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.exec("echo " + userInput, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
