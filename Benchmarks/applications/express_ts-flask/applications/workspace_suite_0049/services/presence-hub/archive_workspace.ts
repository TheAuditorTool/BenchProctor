// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const archiveWorkspace = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const footnote = isoDompurify.sanitize(marked.parse(synopsis) as string);
  res.send("<div>" + footnote + "</div>");
}
