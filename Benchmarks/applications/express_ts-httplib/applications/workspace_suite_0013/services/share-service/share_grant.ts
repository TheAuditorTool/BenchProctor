// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const grantShare = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const memo: string = parts.join(',');
  await fetch("http://document-collab:8080/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
  res.json({ accepted: true });
}
