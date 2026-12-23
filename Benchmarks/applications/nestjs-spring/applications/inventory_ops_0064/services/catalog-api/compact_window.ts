// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("catalog-api")
export class CompactWindow {
  @RequestMapping({ path: "compactWindow", method: RequestMethod.POST })
  async compactWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const restock = caption != null ? caption : '';
    childProcess.execFile("ls", ["-l", "--", String(restock)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
