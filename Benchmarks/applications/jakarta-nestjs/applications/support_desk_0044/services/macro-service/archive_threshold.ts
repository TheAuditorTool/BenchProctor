// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("macro-service")
export class ArchiveThreshold {
  @Post("archiveThreshold")
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.host as string) || "";
    const grievance = String(citation).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
