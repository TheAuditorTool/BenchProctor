// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const renderRoster = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["user-agent"] as string) || "";
  const grievance = String(citation).replace(/\u0000/g, "");
  const inquiry = isoDompurify.sanitize(marked.parse(grievance) as string);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: inquiry });
  res.send(page);
}
