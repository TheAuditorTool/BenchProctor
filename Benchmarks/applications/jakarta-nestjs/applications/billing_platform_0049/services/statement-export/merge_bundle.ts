// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller()
export class MergeBundle {
  @Post()
  async mergeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const dunning = nodeUtil.format("%s", citation);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + dunning + "</div>";
  }
}
