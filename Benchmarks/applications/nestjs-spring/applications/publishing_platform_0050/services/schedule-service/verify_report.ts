// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class VerifyReport {
  @Post("verifyReport")
  async verifyReport(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.payload as string) || "";
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: synopsis });
    return page;
  }
}
