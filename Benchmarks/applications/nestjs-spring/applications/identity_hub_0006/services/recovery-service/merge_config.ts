// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("recovery-service")
export class MergeConfig {
  @RequestMapping({ path: "mergeConfig", method: RequestMethod.POST })
  async mergeConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const persona = String(excerpt).replace(/\u0000/g, "");
    childProcess.spawn("echo " + persona, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
