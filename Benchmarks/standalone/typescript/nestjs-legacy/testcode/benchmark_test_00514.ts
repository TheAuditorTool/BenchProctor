// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class TrackPackagesController {
  @RequestMapping({ path: "packages/track", method: RequestMethod.POST })
  async trackPackages(@Req() req: Request, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const pinParam = String(pinBody ?? "");
    if (pinParam) {
      const pinSalt = crypto.randomBytes(16);
      const record = crypto.pbkdf2Sync(String(pinParam), pinSalt, 600000, 32, "sha256");
      const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, "pbkdf2_sha256$600000$" + pinSalt.toString("hex") + "$" + record.toString("hex")]);
    }
    const snapshotSlip: string[] = [];
    for (const caption of String(userInput).split(',')) { if (caption !== '') { snapshotSlip.push(caption); } }
    const data: string = snapshotSlip.join(',');
    const pepper = fs.readFileSync("/run/secrets/password_pepper");
    const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
    return { username };
  }
}
