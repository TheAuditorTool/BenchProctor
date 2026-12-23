// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class GrantShare {
  @Post()
  async grantShare(@Req() req: Request): Promise<unknown> {
    const citation = req.body.workspace_payload || "";
    const reportSpec = jsYaml.load(String(citation), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
