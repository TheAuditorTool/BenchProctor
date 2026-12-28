// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class ResolveDigest {
  @RequestMapping({ path: "escalation-service/resolveDigest", method: RequestMethod.POST })
  async resolveDigest(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(wording);
    let inquiry = "";
    try { inquiry = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!inquiry.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(inquiry).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
