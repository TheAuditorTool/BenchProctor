// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class PublishDigest {
  @Post("publishDigest/:id")
  async publishDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const _raw = synopsis;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    const fileContent = fs.readFileSync("/var/app/data/" + byline, "utf8");
    return fileContent;
  }
}
