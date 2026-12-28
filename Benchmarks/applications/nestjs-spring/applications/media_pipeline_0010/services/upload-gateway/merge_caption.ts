// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("upload-gateway")
export class MergeCaption {
  @RequestMapping({ path: "mergeCaption", method: RequestMethod.POST })
  async mergeCaption(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const rendition: string = transform(phrase);
    childProcess.execFile("ls", ["-l", "--", String(rendition)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
