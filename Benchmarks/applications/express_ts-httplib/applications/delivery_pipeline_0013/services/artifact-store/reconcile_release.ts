// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileRelease = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const subject = caption != null ? caption : '';
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + subject, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
