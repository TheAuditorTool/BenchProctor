// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("archive-store")
export class PruneRedaction {
  @Post("pruneRedaction")
  async pruneRedaction(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const _input = String(memo);
    let addendum;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': addendum = _input.normalize('NFC'); break;
      default: addendum = _input; break;
    }
    const dossier = "/var/app/data/" + path.basename(addendum);
    fs.createReadStream(dossier).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
