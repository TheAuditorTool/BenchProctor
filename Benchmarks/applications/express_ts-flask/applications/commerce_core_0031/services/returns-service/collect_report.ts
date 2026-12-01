// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectReport = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const voucher: string = transform(remark);
  childProcess.execSync("echo " + voucher);
  res.json({ accepted: true });
}
