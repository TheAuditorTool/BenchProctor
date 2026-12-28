// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const renderCarrier = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const consignment: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + consignment + "</div>");
}
