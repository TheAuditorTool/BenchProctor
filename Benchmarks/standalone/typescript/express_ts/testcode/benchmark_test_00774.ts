// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

const suspendLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = String(req.query.timezone ?? "UTC");
  const remarkBlock = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(topic);
  if (!remarkBlock.success) { res.status(400).json({error:"invalid"}); return; }
  const memo = remarkBlock.data;
  res.set("X-Timezone", memo);
  const strip = userInput;
  const data = (strip && strip.length > 0) ? strip : 'default';
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default suspendLocations;
