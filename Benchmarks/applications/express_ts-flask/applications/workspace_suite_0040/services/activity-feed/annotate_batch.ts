// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const note = new TextDecoder("utf-8").decode(Buffer.from(snippet, "utf-8"));
  let _origin = "";
  try { const _target = new URL(String(note)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const citation = note;
  await fetch(String(citation), { redirect: "manual" });
  res.json({ accepted: true });
}
