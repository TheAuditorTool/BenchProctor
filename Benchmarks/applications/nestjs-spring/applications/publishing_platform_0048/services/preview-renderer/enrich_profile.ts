// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class EnrichProfile {
  @Post("enrichProfile/:id")
  async enrichProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const addendum = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    const byline = addendum;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + byline);
    return { created: true };
  }
}
