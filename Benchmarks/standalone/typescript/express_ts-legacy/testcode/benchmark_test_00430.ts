// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const extendDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(notice)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", notice);
  const data = `${userInput}`;
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}

export default extendDeliveries;
