// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderTicket = async (req: Request, res: Response): Promise<void> => {
  const blurb = process.env.SUPPORT_INPUT_0052 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const inquiry: string = normalize(blurb);
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
