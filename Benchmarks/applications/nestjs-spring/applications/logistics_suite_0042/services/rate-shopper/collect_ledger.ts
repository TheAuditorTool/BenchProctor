// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("rate-shopper")
export class CollectLedger {
  @RequestMapping({ path: "collectLedger", method: RequestMethod.POST })
  async collectLedger(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const tokens = String(blurb).split(',').filter((t) => t.length > 0);
    const consignment = tokens.join(' ');
    fs.createReadStream("/var/app/data/" + consignment).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
