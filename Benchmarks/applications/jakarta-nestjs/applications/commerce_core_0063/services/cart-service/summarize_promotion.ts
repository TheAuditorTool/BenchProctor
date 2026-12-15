// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class SummarizePromotion {
  @RequestMapping({ path: "cart-service/summarizePromotion", method: RequestMethod.POST })
  async summarizePromotion(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const voucher = Buffer.from(snippet, "hex").toString();
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + voucher], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
