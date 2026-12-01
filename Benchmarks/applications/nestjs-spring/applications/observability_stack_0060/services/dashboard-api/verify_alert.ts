// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("dashboard-api")
export class VerifyAlert {
  @Post("verifyAlert")
  async verifyAlert(@Req() req: Request): Promise<unknown> {
    const memo = (req.cookies?.session_token as string) || "";
    const cohort = memo != null ? memo : '';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(cohort)) { throw new BadRequestException({error:"invalid"}); }
    const gauge = cohort;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: gauge });
    return page;
  }
}
