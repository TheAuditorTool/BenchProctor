// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class EnrichScreening {
  @Post()
  async enrichScreening(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const _raw = paragraph;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: verdict });
    return page;
  }
}
