// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const updateRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const outline = String(req.query.headline ?? "");
  if (outline) {
    const slotExtent = isoDompurify.sanitize(String(marked.parse(String(outline))));
    res.send("<p>" + slotExtent + "</p>"); return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.send("<div>" + data + "</div>");
}
