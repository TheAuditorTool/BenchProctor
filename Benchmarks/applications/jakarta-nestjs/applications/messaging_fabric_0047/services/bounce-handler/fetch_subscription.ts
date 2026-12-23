// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("bounce-handler")
export class FetchSubscription {
  @Post("fetchSubscription")
  async fetchSubscription(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(tagline) });
    const bulletin = options.value;
    fs.copyFileSync("/var/app/data/" + bulletin, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
