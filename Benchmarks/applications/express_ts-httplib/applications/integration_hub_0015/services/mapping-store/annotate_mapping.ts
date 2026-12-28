// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const annotateMapping = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const handshake = `${note}`;
  const excerpt = shared.renderMarkdown(handshake);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + excerpt + "</section>"); return;
}
