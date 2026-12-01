// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("member-directory")
export class InviteMember {
  @Post("inviteMember")
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const subtitle = req.body.workspace_payload || "";
    const reportSpec = jsYaml.load(String(subtitle), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
