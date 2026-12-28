// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const splitTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detailLine = String(req.query.parent ?? "/orders");
  const noticeBatch = String(detailLine);
  if (!noticeBatch.startsWith("/") || noticeBatch.startsWith("//") || noticeBatch.includes("\\") || /[\x00-\x20]/.test(noticeBatch)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", noticeBatch);
  const fragmentPanel = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragmentPanel.value;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(data) }).end(); return;
}
