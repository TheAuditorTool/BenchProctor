// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class PublishThreshold {
  @Post("publishThreshold/:id")
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const addendum = `${summary}`;
    if (!/^(asc|desc|name|created)$/.test(String(addendum))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
