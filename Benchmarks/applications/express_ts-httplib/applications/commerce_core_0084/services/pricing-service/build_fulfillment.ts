// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildFulfillment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.ORDERS_INPUT_0084 || "";
  const backorder = excerpt != null ? excerpt : '';
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + backorder);
  res.json({ accepted: true });
}
