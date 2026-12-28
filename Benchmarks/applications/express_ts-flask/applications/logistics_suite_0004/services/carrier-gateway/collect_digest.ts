// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const collectDigest = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-forwarded-host"] as string) || "";
  const consignment = String(excerpt).split(/[ \t]+/).join(" ");
  nodeSerialize.unserialize(consignment);
  res.json({ accepted: true });
}
