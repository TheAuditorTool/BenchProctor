// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("watchlist-sync")
export class NormalizeBatch {
  @Post("normalizeBatch")
  async normalizeBatch(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const verdict = (/^([\s\S]*)$/.exec(String(memo)) as RegExpExecArray)[1];
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(verdict)) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = "/var/app/data/" + verdict;
    fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
