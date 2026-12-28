// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parcel = phrase != null ? phrase : '';
  const consignment = isoDompurify.sanitize(String(parcel));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + consignment + "</section>"); return;
}
