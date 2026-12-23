// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeSnapshot = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const headline: string = normalize(caption);
  childProcess.execFileSync("echo", [headline]);
  res.json({ accepted: true });
}
