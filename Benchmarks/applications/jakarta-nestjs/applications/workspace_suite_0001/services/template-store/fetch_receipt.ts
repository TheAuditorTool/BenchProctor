// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

@Controller()
export class FetchReceipt {
  @RequestMapping({ path: "template-store/fetchReceipt", method: RequestMethod.POST })
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const passage = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const heading: string = normalize(passage);
    const blurb = "/var/app/data/" + path.basename(heading);
    fs.renameSync("/var/app/uploads/incoming.part", blurb);
    return { created: true };
  }
}
