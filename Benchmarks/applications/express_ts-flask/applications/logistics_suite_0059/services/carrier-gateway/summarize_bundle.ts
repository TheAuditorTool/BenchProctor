// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

export const summarizeBundle = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const fields = new Map([["value", String(phrase)]]);
  const consignment = fields.get("value") ?? "";
  const _record = JSON.parse(consignment);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
