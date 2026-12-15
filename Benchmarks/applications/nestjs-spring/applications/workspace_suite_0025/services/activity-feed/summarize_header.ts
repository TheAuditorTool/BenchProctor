// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("activity-feed")
export class SummarizeHeader {
  @RequestMapping({ path: "summarizeHeader", method: RequestMethod.POST })
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: excerpt, get value() { return String(this.raw).normalize("NFC"); } };
    const summary = payload.value;
    fs.unlinkSync("/var/app/data/" + summary);
    return { created: true };
  }
}
