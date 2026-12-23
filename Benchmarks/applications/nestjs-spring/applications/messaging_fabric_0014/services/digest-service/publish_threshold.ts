// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("digest-service")
export class PublishThreshold {
  @RequestMapping({ path: "publishThreshold", method: RequestMethod.POST })
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(summary).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    await axios.create({ baseURL: String(bulletin), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
