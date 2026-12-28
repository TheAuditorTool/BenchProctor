// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishGrants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const column = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  await fetch(String(column), { redirect: "manual" });
  res.json({ accepted: true });
}
