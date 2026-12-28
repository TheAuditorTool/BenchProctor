// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class MergeSnapshot {
  @Post("mergeSnapshot")
  async mergeSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    if (!["ls", "cat", "date", "whoami"].includes(remark)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + remark], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
