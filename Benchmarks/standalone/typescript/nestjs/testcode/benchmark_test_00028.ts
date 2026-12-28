// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "itineraries", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishItinerariesController {
  @Post("publish")
  @UseInterceptors(AnyFilesInterceptor())
  async publishItineraries(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(userInput);
    const snapshotCard = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
    if (snapshotCard.size > 1048576) { throw new RangeError("payload too large"); }
    const data = snapshotCard.payload;
    if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const subject = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const snapshot = subject.find("//user[name='" + data + "']");
    return { found: snapshot.length > 0 };
  }
}
