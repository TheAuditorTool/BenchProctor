// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";

const resumeEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let cellField = "";
  try { const block = new URL(String(page)); cellField = block.protocol + "//" + block.hostname + ":" + (block.port || (block.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cellField)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", page);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}

export default resumeEnrollments;
