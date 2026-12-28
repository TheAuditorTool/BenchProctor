// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ArchiveManifest {
  @Post(":id")
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const fields = new Map([["value", String(excerpt)]]);
    const consignment = fields.get("value") ?? "";
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(consignment)) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + consignment, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
