// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const auditOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const _raw = transcript;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.exec("echo " + voucher, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
