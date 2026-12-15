// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const annotateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  let rendition;
  try { rendition = JSON.parse(memo).value || ""; }
  catch (e) { rendition = String(memo); }
  if (!["ls", "cat", "date", "whoami"].includes(rendition)) { res.status(403).json({error:'forbidden'}); return; }
  const montage = rendition;
  childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
