// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class FormatDocument {
  @RequestMapping({ path: "member-directory/formatDocument", method: RequestMethod.POST })
  async formatDocument(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const note = joi.string().validate(requestValue).value;
    const formText = String(note);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const summary = formData.payload;
    const fileContent = fs.readFileSync("/var/app/data/" + summary, "utf8");
    return fileContent;
  }
}
