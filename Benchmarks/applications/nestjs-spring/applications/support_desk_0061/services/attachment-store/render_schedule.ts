// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class RenderSchedule {
  @RequestMapping({ path: "attachment-store/renderSchedule", method: RequestMethod.POST })
  async renderSchedule(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const inquiry: string = normalize(preface);
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(inquiry)) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = "/var/app/data/" + inquiry;
    fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
