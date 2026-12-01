// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-custom-header"] as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(preface);
  const handshake: string = readInput();
  childProcess.execFileSync("echo", [handshake]);
  res.json({ accepted: true });
}
