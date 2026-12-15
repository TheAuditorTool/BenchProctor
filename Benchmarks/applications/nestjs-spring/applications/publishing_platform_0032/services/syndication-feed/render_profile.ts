// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class RenderProfile {
  @RequestMapping({ path: "syndication-feed/renderProfile", method: RequestMethod.POST })
  async renderProfile(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subject).split("\n").forEach(collect);
    const byline: string = lines.join("\n");
    const resolved = path.resolve("/var/app/data", byline);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const addendum = resolved;
    fs.createReadStream(addendum).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
