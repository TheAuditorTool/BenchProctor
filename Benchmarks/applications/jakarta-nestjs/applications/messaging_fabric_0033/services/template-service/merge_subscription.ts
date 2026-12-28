// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class MergeSubscription {
  @RequestMapping({ path: "template-service/mergeSubscription", method: RequestMethod.POST })
  async mergeSubscription(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    let bulletin;
    try { bulletin = JSON.parse(headline).value || headline; }
    catch (e) { bulletin = headline; }
    fs.createReadStream("/var/app/data/" + bulletin).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
