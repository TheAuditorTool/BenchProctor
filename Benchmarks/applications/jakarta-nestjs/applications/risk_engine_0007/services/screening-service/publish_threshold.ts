// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class PublishThreshold {
  @RequestMapping({ path: "screening-service/publishThreshold", method: RequestMethod.POST })
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const _input = String(headline);
    let verdict;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': verdict = _input.normalize('NFC'); break;
      default: verdict = _input; break;
    }
    const grievance = path.resolve("/var/app/data", verdict);
    if (!grievance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(grievance);
    return { created: true };
  }
}
