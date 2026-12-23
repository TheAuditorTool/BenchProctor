// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class RenderThreshold {
  @Post()
  async renderThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const formText = String(notice);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const verdict = formData.payload;
    const grievance = "/var/app/data/" + path.basename(verdict);
    fs.writeFileSync(grievance, "data");
    return { created: true };
  }
}
