// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class PruneConnector {
  @Post()
  async pruneConnector(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const handshake = String(note).split(",").map((part) => part.trim()).join(",");
    const resolved = path.resolve("/var/app/data", handshake);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const blurb = resolved;
    fs.createReadStream(blurb).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
