// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadReceipt = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(paragraph);
  childProcess.execSync("echo " + backorder);
  res.json({ accepted: true });
}
