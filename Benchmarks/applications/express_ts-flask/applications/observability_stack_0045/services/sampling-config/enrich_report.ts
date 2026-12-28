// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

export const enrichReport = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const cohort = nodeUtil.format("%s", heading);
  nodeSerialize.unserialize(cohort);
  res.json({ accepted: true });
}
