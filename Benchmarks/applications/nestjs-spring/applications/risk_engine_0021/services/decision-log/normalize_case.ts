// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class NormalizeCase {
  @Post("normalizeCase")
  async normalizeCase(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body as string) || "";
    const _raw = quotation;
    const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
    return page;
  }
}
