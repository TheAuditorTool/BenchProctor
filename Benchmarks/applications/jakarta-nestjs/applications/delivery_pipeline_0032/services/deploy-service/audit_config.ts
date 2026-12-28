// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "deploy-service", scope: Scope.DEFAULT })
export class AuditConfig {
  @Post("auditConfig")
  async auditConfig(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(note).split("\n").forEach(collect);
    const summary: string = lines.join("\n");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
    return page;
  }
}
