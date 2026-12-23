// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("archive-store")
export class RenderDigest {
  @RequestMapping({ path: "renderDigest", method: RequestMethod.POST })
  async renderDigest(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const dossier = note != null ? note : '';
    fs.createReadStream("/var/app/data/" + dossier).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
