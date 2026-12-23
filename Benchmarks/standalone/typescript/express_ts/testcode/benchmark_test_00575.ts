// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const updateAccounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.redirect(userInput);
}

export default updateAccounts;
