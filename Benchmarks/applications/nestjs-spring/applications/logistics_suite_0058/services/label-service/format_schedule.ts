// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class FormatSchedule {
  @Post("formatSchedule")
  async formatSchedule(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = phrase;
    const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(parcel)) { throw new ForbiddenException({error:"forbidden"}); }
    const consignment = "/var/app/data/" + parcel;
    fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
