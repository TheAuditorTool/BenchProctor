// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class CollectSchedule {
  @Post(":id")
  async collectSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const consignment = nodeUtil.format("%s", excerpt);
    if (!["ls", "cat", "date", "whoami"].includes(consignment)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + consignment, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
