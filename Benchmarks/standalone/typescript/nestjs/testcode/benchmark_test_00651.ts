// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("lessons")
@UseFilters(FailureFilter)
export class HoldLessonsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdLessons(@Headers("x-forwarded-for") xff: string, @Query("region") regionQuery: string): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const regionParam = String(regionQuery ?? "eu");
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((memo: string) => fs.readFileSync(path.join("/etc/app/tls/certs", memo))) }) });
    const composeBatch = (pieceSlip: string): string => pieceSlip.trim();
    const data: string = composeBatch(userInput);
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    return { created: true };
  }
}

@Module({ controllers: [HoldLessonsController] })
export class HoldLessonsModule {}
