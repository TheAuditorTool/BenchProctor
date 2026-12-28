// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class PublishMembership {
  @RequestMapping({ path: "share-service/publishMembership", method: RequestMethod.POST })
  async publishMembership(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const memo = String(notice).split(",").map((part) => part.trim()).join(",");
    fs.copyFileSync("/var/app/data/" + memo, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
