// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

export const auditHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _mod = await import("./shared.mjs");
  const citation: string = _mod.passthrough(synopsis);
  http.get(citation);
  res.json({ accepted: true });
}
