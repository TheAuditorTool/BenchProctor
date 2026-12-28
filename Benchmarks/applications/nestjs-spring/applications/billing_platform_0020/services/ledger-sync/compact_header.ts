// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("ledger-sync")
export class CompactHeader {
  @RequestMapping({ path: "compactHeader", method: RequestMethod.POST })
  async compactHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const remittance = String(phrase).split(/[ \t]+/).join(" ");
    fs.writeFileSync("/var/uploads/" + remittance, "data");
    return { created: true };
  }
}
