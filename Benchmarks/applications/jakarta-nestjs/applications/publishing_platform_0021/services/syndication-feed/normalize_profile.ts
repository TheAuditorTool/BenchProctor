// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("syndication-feed")
export class NormalizeProfile {
  @RequestMapping({ path: "normalizeProfile", method: RequestMethod.POST })
  async normalizeProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(preface));
    const byline = chunks.join("");
    fs.unlinkSync("/var/app/data/" + byline);
    return { created: true };
  }
}
