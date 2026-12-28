// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "bookings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TrackBookingsController {
  @Post("track")
  async trackBookings(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const sample = String(layoutQuery ?? "index.html");
    const chunkLeaf = "/var/app/data/" + path.basename(sample);
    res.set("X-Layout", fs.existsSync(chunkLeaf) ? "custom" : "standard");
    let remark = "";
    try { remark = fs.realpathSync(path.resolve("/var/app/data", userInput)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!remark.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(remark, "data");
    return { created: true };
  }
}
