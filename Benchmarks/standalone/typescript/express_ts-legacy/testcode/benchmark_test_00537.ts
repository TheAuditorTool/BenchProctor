// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const prioritizeProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let sheetBatch = "";
  try { const excerpt = new URL(String(row)); sheetBatch = excerpt.protocol + "//" + excerpt.hostname + ":" + (excerpt.port || (excerpt.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sheetBatch)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", row);
  const data = nodeUtil.format("%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}
