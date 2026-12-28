// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rateLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const column = String(userInput);
  let data;
  switch (column.startsWith('{') ? 'json' : 'text') {
    case 'json': data = column.normalize('NFC'); break;
    default: data = column; break;
  }
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}
