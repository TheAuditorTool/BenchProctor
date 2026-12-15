// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const loadRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const byline = caption != null ? caption : '';
  childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
