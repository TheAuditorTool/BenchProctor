// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "release-api", scope: Scope.DEFAULT })
export class CutRelease {
  @Post("cutRelease")
  async cutRelease(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    fs.createReadStream("/var/app/data/" + passage).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
