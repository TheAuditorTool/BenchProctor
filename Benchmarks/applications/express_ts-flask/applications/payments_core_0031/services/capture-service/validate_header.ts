// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const disbursement: string = transform(notice);
  nodeSerialize.unserialize(disbursement);
  res.json({ accepted: true });
}
