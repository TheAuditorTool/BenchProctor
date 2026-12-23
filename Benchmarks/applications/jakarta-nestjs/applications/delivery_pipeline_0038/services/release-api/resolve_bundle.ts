// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "release-api", scope: Scope.DEFAULT })
export class ResolveBundle {
  @Post("resolveBundle")
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const transcript: string = transform(heading);
    if (!/^(asc|desc|name|created)$/.test(String(transcript))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execSync("echo " + transcript);
    return { created: true };
  }
}
