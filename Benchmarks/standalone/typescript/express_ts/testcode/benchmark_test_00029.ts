// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const archiveTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(req.query.timezone ?? "UTC");
  const tileGroup = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(note);
  if (!tileGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const sentencePage = tileGroup.data;
  res.set("X-Timezone", sentencePage);
  const headingPage = userInput;
  const data = (headingPage && headingPage.length > 0) ? headingPage : 'default';
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
