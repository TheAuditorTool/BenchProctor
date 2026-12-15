// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("partner-registry")
export class RotateSnapshot {
  @Post("rotateSnapshot")
  async rotateSnapshot(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const synopsis = (req.headers.accept as string) || "";
    const _input = String(synopsis);
    let handshake;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': handshake = _input.normalize('NFC'); break;
      default: handshake = _input; break;
    }
    fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
