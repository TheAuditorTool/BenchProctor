// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class EnrichInvoice {
  @RequestMapping({ path: "ledger-sync/enrichInvoice", method: RequestMethod.POST })
  async enrichInvoice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    const payload = { raw: footnote, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    fs.unlinkSync("/var/app/data/" + arrears);
    return { created: true };
  }
}
