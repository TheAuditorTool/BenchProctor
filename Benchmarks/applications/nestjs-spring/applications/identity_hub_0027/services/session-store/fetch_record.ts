// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class FetchRecord {
  @RequestMapping({ path: "session-store/fetchRecord", method: RequestMethod.POST })
  async fetchRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subtitle).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
