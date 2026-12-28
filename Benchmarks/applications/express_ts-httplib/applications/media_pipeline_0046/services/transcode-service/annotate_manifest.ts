// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.item?.value as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(remark);
  if (!["ls", "cat", "date", "whoami"].includes(montage)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
