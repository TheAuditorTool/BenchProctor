// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("message-api")
export class RenderSnapshot {
  @RequestMapping({ path: "renderSnapshot", method: RequestMethod.POST })
  async renderSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    let bulletin;
    try { bulletin = JSON.parse(phrase).value || phrase; }
    catch (e) { bulletin = phrase; }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + bulletin);
    return { created: true };
  }
}
