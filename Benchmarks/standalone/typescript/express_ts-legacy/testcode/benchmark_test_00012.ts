// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mergePortfolios = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  res.writeHead(200, { "Set-Cookie": "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
