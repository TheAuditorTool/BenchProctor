// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const fetchProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const excerpt = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const consignment: string = normalize(excerpt);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(consignment).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
