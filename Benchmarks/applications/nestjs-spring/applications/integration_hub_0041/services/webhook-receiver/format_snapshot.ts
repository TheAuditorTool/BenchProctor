// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class FormatSnapshot {
  @Post("formatSnapshot")
  async formatSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const handshake = [String(synopsis), ""].filter((item) => item.length > 0)[0] ?? "";
    const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
    return fileContent;
  }
}
