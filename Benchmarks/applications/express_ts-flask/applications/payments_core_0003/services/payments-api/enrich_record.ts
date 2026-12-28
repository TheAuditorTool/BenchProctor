// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

export const enrichRecord = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const remittance = String(notice).split(/[ \t]+/).join(" ");
  const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
