// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class AnnotateManifest {
  @RequestMapping({ path: "cart-service/annotateManifest", method: RequestMethod.POST })
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    childProcess.execFile("ls", ["-l", "--", String(snippet)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
