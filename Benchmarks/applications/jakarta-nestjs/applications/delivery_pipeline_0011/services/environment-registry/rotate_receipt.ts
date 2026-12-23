// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "environment-registry", scope: Scope.DEFAULT })
export class RotateReceipt {
  @Post("rotateReceipt")
  async rotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    if (!["ls", "cat", "date", "whoami"].includes(passage)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + passage, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
