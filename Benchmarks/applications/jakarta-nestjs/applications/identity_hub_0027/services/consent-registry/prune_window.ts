// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";

@Controller("consent-registry")
export class PruneWindow {
  @RequestMapping({ path: "pruneWindow", method: RequestMethod.POST })
  async pruneWindow(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = String(subtitle).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
