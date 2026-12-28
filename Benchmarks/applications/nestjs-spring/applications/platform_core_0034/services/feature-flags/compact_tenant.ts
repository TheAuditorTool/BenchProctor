// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class CompactTenant {
  @RequestMapping({ path: "feature-flags/compactTenant", method: RequestMethod.POST })
  async compactTenant(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = subtitle != null ? subtitle : '';
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
