// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const rotateProfile = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.payload as string) || "";
  const parcel = snippet != null ? snippet : '';
  const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
