// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class RotateTaxonomy {
  @RequestMapping({ path: "taxonomy-service/rotateTaxonomy/:id", method: RequestMethod.POST })
  async rotateTaxonomy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
