// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const normalizeMetric = async (req: Request, res: Response): Promise<void> => {
  const memo = ((req.body?.variables?.input) as string) || "";
  const formData = Object.freeze({ payload: memo });
  const cohort = formData.payload;
  nodeSerialize.unserialize(cohort);
  res.json({ accepted: true });
}
