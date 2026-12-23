// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "tax-calculator", scope: Scope.DEFAULT })
export class ComputeTax {
  @Post("computeTax")
  async computeTax(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const dunning = _requestDoc.value;
    if (!/^(asc|desc|name|created)$/.test(String(dunning))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + dunning);
    return { created: true };
  }
}
