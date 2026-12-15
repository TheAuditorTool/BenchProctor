// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const montage = String(synopsis).replace(/\u0000/g, "");
  const _clean = isoDompurify.sanitize(String(montage));
  const rendition = _clean;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: rendition });
  res.send(page);
}
