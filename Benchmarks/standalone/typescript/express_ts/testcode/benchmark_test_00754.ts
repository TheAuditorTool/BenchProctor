// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const listRewards = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block: string[] = [];
  for (const pageExtent of String(userInput).split(',')) { if (pageExtent !== '') { block.push(pageExtent); } }
  const data: string = block.join(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(data) }).end(); return;
}

export default listRewards;
