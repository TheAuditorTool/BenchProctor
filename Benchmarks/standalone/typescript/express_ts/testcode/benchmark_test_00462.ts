// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const closeEvents = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.multipart_field as string) || "";
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
