// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller("config-service")
export class RenderSchedule {
  @Post("renderSchedule")
  async renderSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const persona = transcript != null ? transcript : '';
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const handshake = persona;
    return "<div>" + handshake + "</div>";
  }
}
