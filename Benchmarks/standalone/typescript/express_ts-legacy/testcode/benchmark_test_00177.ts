// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const summarizeAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passageColumn = String(userInput);
  let data;
  switch (passageColumn.startsWith('{') ? 'json' : 'text') {
    case 'json': data = passageColumn.normalize('NFC'); break;
    default: data = passageColumn; break;
  }
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
