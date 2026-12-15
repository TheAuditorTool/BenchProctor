// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("order-history")
export class RotateReceipt {
  @RequestMapping({ path: "rotateReceipt", method: RequestMethod.POST })
  async rotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const voucher: string = lines.join("\n");
    childProcess.spawnSync("sh", { input: "ls -l " + voucher, encoding: "utf8" });
    return { created: true };
  }
}
