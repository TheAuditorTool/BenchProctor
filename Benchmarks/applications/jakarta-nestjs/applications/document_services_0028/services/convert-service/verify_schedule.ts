// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class VerifySchedule {
  @RequestMapping({ path: "convert-service/verifySchedule", method: RequestMethod.POST })
  async verifySchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const note = joi.string().validate(requestValue).value;
    if (!/^(asc|desc|name|created)$/.test(String(note))) { throw new BadRequestException({error:"invalid"}); }
    const dossier = note;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + dossier);
    return { created: true };
  }
}
