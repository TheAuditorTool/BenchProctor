// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class AuditBundle {
  @RequestMapping({ path: "cart-service/auditBundle", method: RequestMethod.POST })
  async auditBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
