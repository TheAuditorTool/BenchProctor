// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcilePolicy = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body.field as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(preface);
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
