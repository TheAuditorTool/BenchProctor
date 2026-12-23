// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";

@Controller("digest-service")
export class AuditIndex {
  @RequestMapping({ path: "auditIndex", method: RequestMethod.POST })
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const bulletin = nodeUtil.format("%s", summary);
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
