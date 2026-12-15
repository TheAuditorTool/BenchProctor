// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller({ path: "log-shipper", scope: Scope.DEFAULT })
export class MergeMetric {
  @Post("mergeMetric")
  async mergeMetric(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const formText = String(notice);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const gauge = formData.payload;
    const cohort = "/var/app/data/" + path.basename(gauge);
    fs.writeFileSync(cohort, "data");
    return { created: true };
  }
}
