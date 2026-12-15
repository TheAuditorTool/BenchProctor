// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("recovery-service")
export class RenderHeader {
  @RequestMapping({ path: "renderHeader", method: RequestMethod.POST })
  async renderHeader(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    const persona = decodeURIComponent(excerpt);
    const resolved = path.resolve("/var/app/data", persona);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const wording = resolved;
    fs.createReadStream(wording).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
