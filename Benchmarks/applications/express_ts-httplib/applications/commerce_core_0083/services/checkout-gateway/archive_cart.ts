// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveCart = async (req: Request, res: Response): Promise<void> => {
  const headline = process.env.ORDERS_INPUT_0083 || "";
  const backorder = `${headline}`;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
