// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fillTemplate = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.host as string) || "";
  const addendum = subtitle != null ? subtitle : '';
  await fetch("http://index-builder:8080/index_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
