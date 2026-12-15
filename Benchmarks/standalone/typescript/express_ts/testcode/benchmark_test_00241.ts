// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Ajv from "ajv";

export const tallyUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(marked.parse(String(caption))))); return; }
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.send("<div>" + processed + "</div>");
}
