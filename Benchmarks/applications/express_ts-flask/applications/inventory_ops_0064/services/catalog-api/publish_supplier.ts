// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

export const publishSupplier = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-host"] as string) || "";
  const restock = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", caption);
  const _record = JSON.parse(restock);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
