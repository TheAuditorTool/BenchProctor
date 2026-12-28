// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const pinAccounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const caption = String(req.query.headline ?? "");
  if (caption) {
    const stripTile = isoDompurify.sanitize(String(marked.parse(String(caption))));
    res.send("<p>" + stripTile + "</p>"); return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}
