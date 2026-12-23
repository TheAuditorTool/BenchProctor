// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const trackDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let fragmentUnit = "";
  try { const column = new URL(String(strip)); fragmentUnit = column.protocol + "//" + column.hostname + ":" + (column.port || (column.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fragmentUnit)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", strip);
  const data = String(userInput).split(",").map((snapshot) => snapshot.trim()).join(",");
  res.redirect(data);
}
