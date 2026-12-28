// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

export const annotateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const disbursement: string = normalize(phrase);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + disbursement + "</section>"); return;
}
