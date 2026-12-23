// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ValidateSchedule {
  @RequestMapping({ path: "knowledge-index/validateSchedule/:id", method: RequestMethod.POST })
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const inquiry = preface != null ? preface : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
