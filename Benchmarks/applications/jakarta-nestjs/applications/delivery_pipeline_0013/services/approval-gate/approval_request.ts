// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("approval-gate")
export class RequestApproval {
  @Post("requestApproval")
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const tagline = "/var/app/data/" + path.basename(phrase);
    const fileContent = fs.readFileSync(tagline, "utf8");
    return fileContent;
  }
}
