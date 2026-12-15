// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "sla-monitor", scope: Scope.DEFAULT })
export class CheckSla {
  @Post("checkSla")
  async checkSla(@Req() req: Request): Promise<unknown> {
    const synopsis = req.body.support_payload || "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(synopsis)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = synopsis;
    return "<div>" + grievance + "</div>";
  }
}
