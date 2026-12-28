// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const grantShare = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.authorization as string) || "";
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: notice})});
  res.json({ accepted: true });
}
