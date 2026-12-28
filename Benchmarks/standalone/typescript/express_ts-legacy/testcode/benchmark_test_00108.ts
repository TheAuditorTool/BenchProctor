// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const planEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(userInput);
  let data;
  switch (excerpt.startsWith('{') ? 'json' : 'text') {
    case 'json': data = excerpt.normalize('NFC'); break;
    default: data = excerpt; break;
  }
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}
