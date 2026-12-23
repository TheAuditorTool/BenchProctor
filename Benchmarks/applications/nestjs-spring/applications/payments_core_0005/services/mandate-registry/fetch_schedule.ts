// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("mandate-registry")
export class FetchSchedule {
  @RequestMapping({ path: "fetchSchedule", method: RequestMethod.POST })
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const disbursement = nodeUtil.format("%s", transcript);
    return "<div>" + disbursement + "</div>";
  }
}
