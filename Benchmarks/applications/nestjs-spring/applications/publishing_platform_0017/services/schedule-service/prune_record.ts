// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class PruneRecord {
  @Post("pruneRecord")
  async pruneRecord(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const addendum = decodeURIComponent(summary);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + addendum).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
