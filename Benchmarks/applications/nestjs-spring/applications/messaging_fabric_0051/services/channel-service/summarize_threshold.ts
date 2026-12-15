// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class SummarizeThreshold {
  @Post("summarizeThreshold")
  async summarizeThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(caption));
    const bulletin = chunks.join("");
    fs.writeFileSync("/var/uploads/" + bulletin, "data");
    return { created: true };
  }
}
