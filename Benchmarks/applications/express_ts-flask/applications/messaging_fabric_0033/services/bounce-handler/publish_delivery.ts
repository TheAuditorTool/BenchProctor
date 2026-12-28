// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishDelivery = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
