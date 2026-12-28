// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class PruneThreshold {
  @RequestMapping({ path: "bounce-handler/pruneThreshold/:id", method: RequestMethod.POST })
  async pruneThreshold(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const bulletin = headline != null ? headline : '';
    const excerpt = path.resolve("/var/app/data", bulletin);
    if (!excerpt.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(excerpt).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
