// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const resolveManifest = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const parcel = nodeUtil.format("%s", caption);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + parcel + "</section>"); return;
}
