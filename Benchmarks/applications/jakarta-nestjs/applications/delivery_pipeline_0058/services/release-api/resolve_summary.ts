// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class ResolveSummary {
  @Post(":id")
  async resolveSummary(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const summary: string = transform(footnote);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(summary)) { throw new ForbiddenException({error:"forbidden"}); }
    const excerpt = "/var/app/data/" + summary;
    fs.createReadStream(excerpt).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
