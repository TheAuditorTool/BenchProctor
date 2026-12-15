// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class ExportEscalation {
  @RequestMapping({ path: "ticket-router/exportEscalation", method: RequestMethod.POST })
  async exportEscalation(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const formText = String(tagline);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const inquiry = formData.payload;
    const resolved = path.resolve("/var/app/data", inquiry);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const grievance = resolved;
    fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
