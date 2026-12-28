// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

export const verifyPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const montage = `${snippet}`;
  const rendition = shared.renderMarkdown(montage);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}
