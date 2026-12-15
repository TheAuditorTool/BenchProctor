// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const passage = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(passage);
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  http.get(excerpt);
  res.json({ accepted: true });
}
