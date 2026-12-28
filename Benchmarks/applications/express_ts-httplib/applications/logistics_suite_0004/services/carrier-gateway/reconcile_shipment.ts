// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const reconcileShipment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.SHIPPING_INPUT_0004 || "";
  const consignment = nodeUtil.format("%s", excerpt);
  fs.unlinkSync("/var/app/data/" + consignment);
  res.json({ accepted: true });
}
