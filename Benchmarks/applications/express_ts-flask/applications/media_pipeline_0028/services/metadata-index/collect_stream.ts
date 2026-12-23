// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectStream = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
