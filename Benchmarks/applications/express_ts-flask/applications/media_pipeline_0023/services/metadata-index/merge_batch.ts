// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";

export const mergeBatch = async (req: Request, res: Response): Promise<void> => {
  const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let montage;
  try { montage = JSON.parse(quotation).value || ""; }
  catch (e) { montage = String(quotation); }
  const _clean = isoDompurify.sanitize(montage);
  const rendition = _clean;
  res.send("<div>" + rendition + "</div>");
}
