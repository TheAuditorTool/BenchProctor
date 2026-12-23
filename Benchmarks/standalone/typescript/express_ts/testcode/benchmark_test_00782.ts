// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const listAgreements = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let quotePiece = "";
  try { const part = new URL(String(sample)); quotePiece = part.protocol + "//" + part.hostname + ":" + (part.port || (part.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(quotePiece)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", sample);
  const subject = new Map([["value", String(userInput)]]);
  const data = subject.get("value") ?? "";
  const block = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(block), { redirect: "manual" });
  res.json({ accepted: true });
}
