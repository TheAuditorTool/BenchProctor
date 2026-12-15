// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("activity-feed")
export class PublishWindow {
  @RequestMapping({ path: "publishWindow", method: RequestMethod.POST })
  async publishWindow(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const summary = Buffer.from(excerpt, "hex").toString();
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(summary)) { throw new ForbiddenException({error:"forbidden"}); }
    const quotation = "/var/app/data/" + summary;
    fs.createReadStream(quotation).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
