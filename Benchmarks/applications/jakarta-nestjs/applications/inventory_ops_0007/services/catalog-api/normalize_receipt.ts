// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller()
export class NormalizeReceipt {
  @RequestMapping({ path: "catalog-api/normalizeReceipt", method: RequestMethod.POST })
  async normalizeReceipt(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const backorder = String(notice).split(/[ \t]+/).join(" ");
    fs.createReadStream("/var/app/data/" + backorder).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
