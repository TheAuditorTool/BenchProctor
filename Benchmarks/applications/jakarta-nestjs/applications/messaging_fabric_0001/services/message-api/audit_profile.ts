// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("message-api")
export class AuditProfile {
  @Post("auditProfile")
  async auditProfile(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers.host as string) || "";
    const bulletin = footnote != null ? footnote : '';
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
