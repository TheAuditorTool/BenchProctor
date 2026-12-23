// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class FetchSchedule {
  @Post()
  async fetchSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const verdict: string = String(notice).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
