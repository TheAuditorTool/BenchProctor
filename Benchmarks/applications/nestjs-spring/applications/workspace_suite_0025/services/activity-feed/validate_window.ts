// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("activity-feed")
export class ValidateWindow {
  @RequestMapping({ path: "validateWindow", method: RequestMethod.POST })
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const summary = nodeUtil.format("%s", excerpt);
    if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { throw new BadRequestException({error:"invalid"}); }
    const quotation = summary;
    childProcess.spawn("echo " + quotation, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
