// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  const handshake = `${subtitle}`;
  childProcess.execSync("echo " + handshake);
  res.json({ accepted: true });
}
