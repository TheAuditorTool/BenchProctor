// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("redaction-service")
export class ValidateRedaction {
  @RequestMapping({ path: "validateRedaction", method: RequestMethod.POST })
  async validateRedaction(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const addendum = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
    http.get(addendum);
    return { created: true };
  }
}
