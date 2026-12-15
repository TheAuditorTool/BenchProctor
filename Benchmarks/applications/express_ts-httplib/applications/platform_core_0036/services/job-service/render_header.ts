// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Ajv from "ajv";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const handshake = nodeUtil.format("%s", blurb);
  const persona = isoDompurify.sanitize(String(marked.parse(String(handshake))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}
