// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadMetric = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = snippet;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawn("echo " + gauge, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
