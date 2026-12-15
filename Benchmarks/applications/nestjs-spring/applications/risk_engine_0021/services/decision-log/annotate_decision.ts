// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class AnnotateDecision {
  @Post("annotateDecision")
  async annotateDecision(@Req() req: Request): Promise<unknown> {
    const quotation = (req.headers["x-custom-header"] as string) || "";
    const grievance = nodeUtil.format("%s", quotation);
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const verdict = grievance;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
    return page;
  }
}
