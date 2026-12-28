// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const auditBatch = async (req: Request, res: Response): Promise<void> => {
  const preface = process.env.SHIPPING_INPUT_0076 || "";
  const consignment = `${preface}`;
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + consignment);
  res.json({ accepted: true });
}
