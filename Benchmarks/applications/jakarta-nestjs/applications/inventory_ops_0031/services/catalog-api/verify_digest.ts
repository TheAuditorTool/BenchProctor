// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller({ path: "catalog-api", scope: Scope.DEFAULT })
export class VerifyDigest {
  @Post("verifyDigest")
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const restock = decodeURIComponent(summary);
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = restock;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
    return page;
  }
}
