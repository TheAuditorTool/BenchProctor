// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class TrackCarriersController {
  @Post("track")
  async trackCarriers(@Headers("authorization") auth: string, @Req() req: Request): Promise<unknown> {
    const userInput = auth || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const recordId = Number.parseInt(String(data), 10);
    const owned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!owned) { throw new ForbiddenException({ error: "forbidden" }); }
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
