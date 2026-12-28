// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

const reopenDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const remarkBatch = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!remarkBatch.success) { res.status(400).json({error:"invalid"}); return; }
  const partRecord = remarkBatch.data;
  childProcess.spawn("echo " + partRecord, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}

export default reopenDevices;
