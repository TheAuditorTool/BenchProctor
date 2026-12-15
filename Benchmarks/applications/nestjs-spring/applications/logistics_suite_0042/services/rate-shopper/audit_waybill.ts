// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("rate-shopper")
export class AuditWaybill {
  @RequestMapping({ path: "auditWaybill", method: RequestMethod.POST })
  async auditWaybill(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    if (!/^[a-zA-Z0-9_.%]+$/.test(blurb)) { throw new BadRequestException({error:"invalid"}); }
    const parcel = blurb;
    childProcess.execSync("echo " + parcel);
    return { created: true };
  }
}
