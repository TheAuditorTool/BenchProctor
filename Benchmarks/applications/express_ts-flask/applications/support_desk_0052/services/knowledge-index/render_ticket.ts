// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderTicket = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers.accept as string) || "";
  const inquiry = (/^([\s\S]*)$/.exec(String(blurb)) as RegExpExecArray)[1];
  fs.unlinkSync("/var/app/data/" + inquiry);
  res.json({ accepted: true });
}
