// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const buildSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const text: string = String(phrase);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const addendum: string = collected.join('');
  const byline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  await fetch(String(byline), { redirect: "manual" });
  res.json({ accepted: true });
}
