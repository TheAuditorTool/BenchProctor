// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller("syndication-feed")
export class FormatProfile {
  @Post("formatProfile")
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const byline: string = normalize(transcript);
    const addendum = "/var/app/data/" + path.basename(byline);
    const fileContent = fs.readFileSync(addendum, "utf8");
    return fileContent;
  }
}
