// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller()
export class AnnotateDecision {
  @Post()
  async annotateDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const quotation = joi.string().validate(requestValue).value;
    const [grievance] = String(quotation).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const verdict = grievance;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
    return page;
  }
}
