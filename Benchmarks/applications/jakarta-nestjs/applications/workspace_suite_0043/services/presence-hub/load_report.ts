// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class LoadReport {
  @RequestMapping({ path: "presence-hub/loadReport", method: RequestMethod.POST })
  async loadReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const footnote = String(note).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + footnote + "</div>";
  }
}
