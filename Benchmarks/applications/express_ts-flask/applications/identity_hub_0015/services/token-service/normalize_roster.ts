// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeRoster = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-custom-header"] as string) || "";
  const persona = String(citation).split(",").map((part) => part.trim()).join(",");
  const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await fetch(String(preface), { redirect: "manual" });
  res.json({ accepted: true });
}
