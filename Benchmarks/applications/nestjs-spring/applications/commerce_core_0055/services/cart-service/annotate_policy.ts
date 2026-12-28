// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const backorder = transcript != null ? transcript : '';
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + backorder);
    return { created: true };
  }
}
