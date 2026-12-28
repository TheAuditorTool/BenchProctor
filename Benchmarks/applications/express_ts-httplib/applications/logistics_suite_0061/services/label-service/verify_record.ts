// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const verifyRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = subject;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
