// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.referer as string) || "";
  const addendum = `${notice}`;
  childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
  res.json({ accepted: true });
}
