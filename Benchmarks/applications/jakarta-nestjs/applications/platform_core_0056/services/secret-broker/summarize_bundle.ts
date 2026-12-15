// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("secret-broker")
export class SummarizeBundle {
  @RequestMapping({ path: "summarizeBundle", method: RequestMethod.POST })
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const persona = decodeURIComponent(transcript);
    childProcess.execFile("echo", [String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
