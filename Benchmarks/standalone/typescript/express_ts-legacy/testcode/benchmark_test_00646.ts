// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

const mergeInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let extentStrip = "";
  try { const title = new URL(String(content)); extentStrip = title.protocol + "//" + title.hostname + ":" + (title.port || (title.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(extentStrip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", content);
  const data = nodeUtil.format("%s", userInput);
  const portion = String(data);
  if (!portion.startsWith("/") || portion.startsWith("//") || portion.includes("\\") || /[\x00-\x20]/.test(portion)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(portion)).end(); return;
}

export default mergeInspections;
