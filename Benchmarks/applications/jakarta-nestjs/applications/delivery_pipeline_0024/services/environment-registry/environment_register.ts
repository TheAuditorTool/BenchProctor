// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RegisterEnvironment {
  @Post("registerEnvironment")
  async registerEnvironment(@Req() req: Request): Promise<unknown> {
    const blurb = req.body.delivery_payload || "";
    if (!/^(asc|desc|name|created)$/.test(String(blurb))) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + blurb + "</div>";
  }
}
