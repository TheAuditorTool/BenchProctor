// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = transcript;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("ls", ["-l", "--", String(voucher)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
