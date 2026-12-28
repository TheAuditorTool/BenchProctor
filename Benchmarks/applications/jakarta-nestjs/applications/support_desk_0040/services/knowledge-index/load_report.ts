// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class LoadReport {
  @Post()
  async loadReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const grievance = decodeURIComponent(wording);
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: grievance });
    return page;
  }
}
