// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const reviewAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let extentPiece = "";
  try { const block = new URL(String(subject)); extentPiece = block.protocol + "//" + block.hostname + ":" + (block.port || (block.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(extentPiece)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", subject);
  const page = new Map([["value", String(userInput)]]);
  const data = page.get("value") ?? "";
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}
