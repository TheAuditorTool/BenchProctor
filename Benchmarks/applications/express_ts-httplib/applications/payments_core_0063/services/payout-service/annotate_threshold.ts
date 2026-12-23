// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const annotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  let ledger;
  try { ledger = JSON.parse(transcript).value || ""; }
  catch (e) { ledger = String(transcript); }
  const remittance = isoDompurify.sanitize(String(marked.parse(String(ledger))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: remittance });
  res.send(page);
}
