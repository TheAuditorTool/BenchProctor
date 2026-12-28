// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("refund-service")
export class PrunePolicy {
  @Post("prunePolicy")
  async prunePolicy(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const remittance = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", wording);
    let dunning = "";
    try { dunning = fs.realpathSync(path.resolve("/var/app/data", remittance)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!dunning.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(dunning).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
