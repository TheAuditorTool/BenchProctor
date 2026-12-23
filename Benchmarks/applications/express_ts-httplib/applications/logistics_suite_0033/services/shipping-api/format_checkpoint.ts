// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = excerpt;
  const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("echo", [String(consignment)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
