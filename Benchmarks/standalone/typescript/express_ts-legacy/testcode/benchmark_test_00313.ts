// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

const notifyVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let outlineSheet = "";
  try { const content = new URL(String(excerpt)); outlineSheet = content.protocol + "//" + content.hostname + ":" + (content.port || (content.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(outlineSheet)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", excerpt);
  const data = nodeUtil.format("%s", userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

export default notifyVendors;
