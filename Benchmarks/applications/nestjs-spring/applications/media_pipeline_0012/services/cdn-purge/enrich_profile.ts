// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("cdn-purge")
export class EnrichProfile {
  @RequestMapping({ path: "enrichProfile/:id", method: RequestMethod.POST })
  async enrichProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const rendition = String(passage).replace(/\u0000/g, "");
    childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
