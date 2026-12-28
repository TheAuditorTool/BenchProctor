// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

export const prioritizeDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment: string = String(userInput);
  const excerptLeaf: string[] = [];
  let memoRecord = 0;
  while (memoRecord < fragment.length) { excerptLeaf.push(fragment.slice(memoRecord, memoRecord + 4096)); memoRecord += 4096; }
  const data: string = excerptLeaf.join('');
  const sectionLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(sectionLot);
  res.json({ accepted: true });
}
